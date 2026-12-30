import { NextRequest, NextResponse } from 'next/server'

import { filterCourses } from '@/lib/courses'

export async function GET(request: NextRequest) {
  const filter = request.nextUrl.searchParams.get('filter')
  const courses = filterCourses(filter)
  return NextResponse.json({ courses, total: courses.length })
}
