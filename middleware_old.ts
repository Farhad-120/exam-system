import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// ১. 'middleware' নামে ফাংশন এক্সপোর্ট করুন (অথবা export default ব্যবহার করুন)
export function middleware(request: NextRequest) {
  // আপনার মিডলওয়্যার লজিক এখানে থাকবে
  return NextResponse.next();
}

// ২. (ঐচ্ছিক) কোন কোন রুট/পাথে মিডলওয়্যার চলবে তা নির্ধারণ করুন
export const config = {
  matcher: ['/dashboard/:path*', '/api/:path*'],
};