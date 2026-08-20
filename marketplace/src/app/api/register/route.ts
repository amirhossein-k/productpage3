import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const body = await req.json();
    const { name, email, password, phone, role, sellerStoreName, sellerStoreDescription } = body;

    // Validate required fields
    if (!name || !email || !password || !phone) {
      return NextResponse.json(
        { error: 'لطفا تمام فیلدهای الزامی را پر کنید' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'کاربری با این ایمیل قبلا ثبت شده است' },
        { status: 400 }
      );
    }

    // Create new user
    const userData: any = {
      name,
      email,
      password,
      phone,
      role: role || 'customer',
    };

    // Add seller-specific fields if registering as seller
    if (role === 'seller') {
      if (!sellerStoreName) {
        return NextResponse.json(
          { error: 'نام فروشگاه برای فروشندگان الزامی است' },
          { status: 400 }
        );
      }
      userData.sellerStoreName = sellerStoreName;
      userData.sellerStoreDescription = sellerStoreDescription;
    }

    const user = await User.create(userData);

    return NextResponse.json(
      {
        message: 'ثبت نام با موفقیت انجام شد',
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          sellerStoreName: user.sellerStoreName,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: error.message || 'خطا در ثبت نام' },
      { status: 500 }
    );
  }
}
