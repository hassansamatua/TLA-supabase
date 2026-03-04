# Library Membership System - Supabase Version

This is a complete migration of the original MySQL-based library membership system to use Supabase as the database and authentication provider.

## Features

- **User Authentication**: Registration, login, logout with JWT tokens
- **User Profiles**: Comprehensive profile management with membership details
- **Membership Management**: Different membership types with expiry tracking
- **Payment Processing**: Integration ready for AzamPay or other payment providers
- **Admin Dashboard**: User approval, payment tracking, and system management
- **Security**: Row Level Security (RLS) policies in Supabase

## Setup Instructions

### 1. Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor and run the schema from `supabase/schema.sql`
3. Enable the required extensions if needed
4. Configure authentication settings in the Supabase dashboard

### 2. Environment Configuration

1. Copy `.env.local.example` to `.env.local`
2. Fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
JWT_SECRET=your-jwt-secret
```

### 3. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 4. Database Schema

The system uses the following main tables:

- **users**: User accounts and authentication
- **user_profiles**: Extended user information and membership details
- **payments**: Payment transactions and history
- **membership_sequence**: Sequence for generating membership numbers

### 5. API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - User logout

#### Membership
- `GET /api/membership` - Get user membership info
- `POST /api/membership` - Create/update membership

#### Payments
- `GET /api/payments` - Get user payment history
- `POST /api/payments` - Initiate new payment

#### Admin
- `GET /api/admin/users` - Get all users (admin only)
- `PATCH /api/admin/users` - Approve/reject users (admin only)
- `GET /api/admin/payments` - Get all payments (admin only)

## Key Differences from MySQL Version

### Database Layer
- **MySQL PDO** → **Supabase PostgreSQL**
- **Raw SQL queries** → **Supabase client SDK**
- **Manual connection management** → **Automatic connection pooling**

### Authentication
- **Custom JWT implementation** → **Enhanced JWT with Supabase integration**
- **Session management** → **HTTP-only cookies**
- **Row Level Security** → **Supabase RLS policies**

### API Architecture
- **PHP endpoints** → **Next.js API routes**
- **Manual CORS handling** → **Next.js built-in CORS**
- **Error handling** → **Standardized JSON responses**

### Security Enhancements
- **RLS policies** for data access control
- **Admin-only endpoints** with proper authorization
- **HTTP-only cookies** for token storage
- **Input validation** and sanitization

## Migration Notes

### Data Migration
To migrate existing data from MySQL to Supabase:

1. Export your MySQL data to CSV files
2. Use the Supabase CSV import功能 or write a migration script
3. Update user passwords to use bcrypt hashing
4. Regenerate membership numbers if needed

### Payment Integration
The payment system is designed to work with AzamPay but can be easily adapted for other providers:

1. Update the payment creation logic in `/api/payments/route.ts`
2. Implement webhook handling for payment confirmations
3. Update the payment status tracking logic

### Admin Features
The admin system includes:

- User approval workflow
- Payment monitoring
- Membership management
- System analytics (can be extended)

## Development

### Running the Development Server

```bash
npm run dev
# or
pnpm dev
```

### Building for Production

```bash
npm run build
npm start
```

### Environment Variables

Make sure to set these environment variables in production:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `JWT_SECRET`

## Security Considerations

1. **Row Level Security**: All tables have RLS enabled
2. **Admin Authorization**: Admin endpoints verify admin status
3. **Input Validation**: All inputs are validated before processing
4. **Password Security**: All passwords are bcrypt hashed
5. **JWT Security**: Tokens have expiration and are HTTP-only

## Support

For issues related to:
- **Supabase**: Check Supabase documentation
- **Next.js**: Check Next.js documentation
- **Migration**: Refer to this README and the original project documentation

## Next Steps

1. Set up your Supabase project
2. Run the database schema
3. Configure environment variables
4. Test the authentication flow
5. Implement payment provider integration
6. Set up admin accounts
7. Migrate existing data if needed
