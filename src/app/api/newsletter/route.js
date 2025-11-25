import clientPromise from '../../lib/mongodb';

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes('@')) {
      return new Response(JSON.stringify({ message: 'Invalid email' }), { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('unishoewebsite'); // Use your DB name here

    await db.collection('newsletter').insertOne({ email });

    return new Response(JSON.stringify({ message: 'Success' }), { status: 201 });
  } catch (error) {
    console.error('Error in POST /newsletter:', error);
    return new Response(JSON.stringify({ message: 'Something went wrong.' }), { status: 500 });
  }
}
