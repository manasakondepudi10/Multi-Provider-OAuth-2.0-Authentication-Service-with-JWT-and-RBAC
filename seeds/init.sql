CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Admin user
INSERT INTO "User" (id, name, email, password_hash, role)
VALUES (
    gen_random_uuid(),
    'Admin User',
    'admin@example.com',
    '$2b$10$K8vMZJ7Y8i0JmUuE2zWJke2oV7n6lFvV7s1O0pG6Vd1pLr6rV6K9C', -- AdminPassword123!
    'admin'
)
ON CONFLICT (email) DO NOTHING;

-- Regular user
INSERT INTO "User" (id, name, email, password_hash, role)
VALUES (
    gen_random_uuid(),
    'Regular User',
    'user@example.com',
    '$2b$10$7n9s3oGQbM5rCq3Z1vQ9e.Ox6i1pP7zC2rYq3vT0x5lN8g0yF1Q9W', -- UserPassword123!
    'user'
)
ON CONFLICT (email) DO NOTHING;
