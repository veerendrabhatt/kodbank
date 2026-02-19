import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET;

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;

        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Verify token
        const decoded = jwt.verify(token, JWT_SECRET);

        // Fetch balance using uid from subject (sub)
        // Using current table/column names from first prompt as they were explicit
        const [rows] = await pool.execute('SELECT balance FROM KodUser WHERE uid = ?', [decoded.sub]);
        const user = rows[0];

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ balance: user.balance });
    } catch (error) {
        console.error('Balance API error:', error);
        return NextResponse.json({ error: 'Unauthorized or server error' }, { status: 401 });
    }
}
