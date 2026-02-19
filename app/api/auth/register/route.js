import { NextResponse } from 'next/server';
import pool from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(request) {
    try {
        const { username, email, password, phone, role } = await request.json();

        if (!username || !email || !password) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Default balance is 100000.00 as per requirements
        const balance = 100000.00;
        const hashedPassword = await bcrypt.hash(password, 10);
        const userRole = role || 'Customer';

        const [result] = await pool.execute(
            'INSERT INTO KodUser (username, email, password, balance, phone, role) VALUES (?, ?, ?, ?, ?, ?)',
            [username, email, hashedPassword, balance, phone, userRole]
        );

        return NextResponse.json({ message: 'User registered successfully', uid: result.insertId }, { status: 201 });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return NextResponse.json({ error: 'Username or email already exists' }, { status: 409 });
        }
        console.error('Registration error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
