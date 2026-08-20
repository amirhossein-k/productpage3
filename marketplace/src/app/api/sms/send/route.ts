import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import SMSLog from '@/models/SMSLog';
import { sendSMS } from '@/lib/sms';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: 'لطفا وارد حساب کاربری خود شوید' },
        { status: 401 }
      );
    }

    await dbConnect();

    const body = await req.json();
    const { phoneNumber, message } = body;

    // Validate input
    if (!phoneNumber || !message) {
      return NextResponse.json(
        { error: 'شماره تلفن و متن پیامک الزامی است' },
        { status: 400 }
      );
    }

    // Validate phone number format (Iranian mobile numbers)
    const phoneRegex = /^09[0-9]{9}$/;
    if (!phoneRegex.test(phoneNumber)) {
      return NextResponse.json(
        { error: 'شماره موبایل معتبر نیست' },
        { status: 400 }
      );
    }

    // Check user permissions
    const canSendSMS = session.user.role === 'admin' || session.user.role === 'seller';
    if (!canSendSMS) {
      return NextResponse.json(
        { error: 'شما مجوز ارسال پیامک ندارید' },
        { status: 403 }
      );
    }

    // Send SMS
    const result = await sendSMS(phoneNumber, message);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'پیامک با موفقیت ارسال شد',
        messageId: result.messageId,
      });
    } else {
      return NextResponse.json({
        success: false,
        error: result.error || 'خطا در ارسال پیامک',
      }, { status: 500 });
    }
  } catch (error: any) {
    console.error('SMS API error:', error);
    return NextResponse.json(
      { error: error.message || 'خطا در سرور' },
      { status: 500 }
    );
  }
}

// Get SMS logs for admin/seller
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: 'لطفا وارد حساب کاربری خود شوید' },
        { status: 401 }
      );
    }

    await dbConnect();

    // Only admin and sellers can view SMS logs
    if (session.user.role !== 'admin' && session.user.role !== 'seller') {
      return NextResponse.json(
        { error: 'شما مجوز مشاهده گزارش پیامک‌ها را ندارید' },
        { status: 403 }
      );
    }

    // Get query parameters
    const { searchParams } = new URL(req.url);
    const limit = parseInt(searchParams.get('limit') || '50');
    const page = parseInt(searchParams.get('page') || '1');
    const status = searchParams.get('status');

    const query: any = {};
    
    // Filter by status if provided
    if (status) {
      query.status = status;
    }

    const smsLogs = await SMSLog.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit)
      .lean();

    const total = await SMSLog.countDocuments(query);

    return NextResponse.json({
      success: true,
      data: smsLogs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    console.error('Get SMS logs error:', error);
    return NextResponse.json(
      { error: error.message || 'خطا در سرور' },
      { status: 500 }
    );
  }
}
