ALTER TABLE customers
ADD COLUMN role VARCHAR(30) NOT NULL DEFAULT 'customer';

ALTER TABLE customers
ADD CONSTRAINT customers_role_check
CHECK (role IN (
  'customer',
  'support_agent',
  'operations_analyst',
  'finance_admin',
  'platform_admin'
));

CREATE INDEX idx_customers_role ON customers(role);
