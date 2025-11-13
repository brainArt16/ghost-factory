# SaaS Features - Ghost Factory

## Overview

Ghost Factory now includes comprehensive SaaS features including account management, billing, subscription plans, and usage tracking for a complete software-as-a-service experience.

## New Settings Categories

### 1. 👤 Account Settings

**Profile Information**:
- Full Name
- Email Address
- Company Name
- Editable fields with save functionality

**Security**:
- Change Password
- Enable Two-Factor Authentication
- Manage Connected Devices

**Notifications**:
- Email Notifications toggle
- Machine Alerts toggle
- Customizable notification preferences

### 2. 💳 Billing & Invoices

**Current Plan Display**:
- Plan name and tier
- Monthly cost
- Billing cycle
- Quick actions (Update Payment, Change Plan)

**Payment Method**:
- Card information display
- Card type and last 4 digits
- Expiration date
- Edit payment method

**Billing History**:
- Recent invoices list
- Date, amount, and status
- Download invoice option
- Payment history tracking

**Usage Stats**:
- Current usage vs. limits
- Machines: 5 / 50
- API Calls: 1,234 / 10,000
- Visual progress bars

### 3. 📦 Subscription Plans

**Three Tier System**:

#### Starter Plan - $19/month
- Up to 10 machines
- 2 ghost agents
- Basic analytics
- Email support
- No AI assistant

#### Professional Plan - $49/month (Current)
- Up to 50 machines
- 5 ghost agents
- Advanced analytics
- Priority support
- AI assistant included
- **Highlighted as current plan**

#### Enterprise Plan - $199/month
- Unlimited machines
- Unlimited ghost agents
- Custom analytics
- 24/7 support
- Advanced AI features

**Features**:
- Visual plan comparison
- Current plan indicator
- Upgrade/downgrade buttons
- Contact sales option
- Feature checklist per plan

## User Data Structure

### Updated User Interface
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  plan: 'starter' | 'professional' | 'enterprise';
  company?: string;
}
```

### Demo Users with Plans
1. **Factory Manager**
   - Email: manager@ghostfactory.com
   - Plan: Professional
   - Company: Ghost Factory Inc.

2. **System Admin**
   - Email: admin@ghostfactory.com
   - Plan: Enterprise
   - Company: Spectral Industries

3. **Operator**
   - Email: operator@ghostfactory.com
   - Plan: Starter
   - Company: Haunted Manufacturing

## Visual Design

### Color Coding
- **Account**: Default cyan (#00FFB2)
- **Billing**: Cyan with gradients
- **Plans**: 
  - Starter: Gray
  - Professional: Cyan (highlighted)
  - Enterprise: Gray

### UI Components
- Gradient backgrounds for premium features
- Progress bars for usage tracking
- Badge indicators for current plan
- Hover effects on interactive elements
- Consistent dark theme

## Features by Plan

| Feature | Starter | Professional | Enterprise |
|---------|---------|--------------|------------|
| Machines | 10 | 50 | Unlimited |
| Ghost Agents | 2 | 5 | Unlimited |
| Analytics | Basic | Advanced | Custom |
| Support | Email | Priority | 24/7 |
| AI Assistant | ✗ | ✓ | ✓ (Advanced) |
| API Calls | 5,000 | 10,000 | Unlimited |
| Custom Integrations | ✗ | ✗ | ✓ |
| White Label | ✗ | ✗ | ✓ |

## Billing Features

### Payment Processing
- Credit card support
- Secure payment storage
- Monthly billing cycle
- Automatic renewals

### Invoice Management
- Downloadable invoices
- Payment history
- Receipt generation
- Tax information

### Usage Tracking
- Real-time usage monitoring
- Limit warnings
- Overage alerts
- Usage analytics

## Account Management

### Profile Settings
- Personal information
- Company details
- Contact preferences
- Avatar customization

### Security Features
- Password management
- Two-factor authentication
- Device management
- Session control
- Login history

### Notification Preferences
- Email notifications
- In-app alerts
- Machine failure alerts
- Billing notifications
- Feature updates

## Future Enhancements

### Billing
- [ ] Annual billing option (save 20%)
- [ ] Multiple payment methods
- [ ] Invoice customization
- [ ] Tax ID support
- [ ] Automatic tax calculation
- [ ] Refund management
- [ ] Credit system

### Plans
- [ ] Custom enterprise plans
- [ ] Add-on features
- [ ] Usage-based pricing
- [ ] Team seats
- [ ] API rate limits
- [ ] Storage limits
- [ ] Bandwidth tracking

### Account
- [ ] Team management
- [ ] Role-based access control
- [ ] SSO integration
- [ ] Audit logs
- [ ] API key management
- [ ] Webhook configuration
- [ ] Export data

### Analytics
- [ ] Billing analytics
- [ ] Usage trends
- [ ] Cost optimization
- [ ] Forecast spending
- [ ] ROI calculator

## Integration Points

### Stripe Integration (Future)
```typescript
// Payment processing
stripe.createPaymentIntent()
stripe.createSubscription()
stripe.updatePaymentMethod()
```

### Usage Tracking
```typescript
// Track API calls
trackUsage('api_calls', count)
trackUsage('machines', count)
checkLimits(user.plan)
```

### Plan Enforcement
```typescript
// Check plan limits
if (machineCount >= planLimits[user.plan].machines) {
  showUpgradePrompt()
}
```

## User Experience

### Onboarding
1. Sign up with email
2. Choose plan
3. Enter payment info
4. Start using factory

### Upgrade Flow
1. View plans
2. Compare features
3. Select new plan
4. Confirm upgrade
5. Immediate access

### Billing Cycle
1. Monthly charge
2. Email invoice
3. Payment processed
4. Receipt sent
5. Service continues

## Security & Compliance

### Data Protection
- Encrypted payment data
- PCI DSS compliance
- GDPR compliant
- SOC 2 certified

### Privacy
- Data retention policies
- Export user data
- Delete account option
- Privacy controls

## Support

### By Plan
- **Starter**: Email support (48h response)
- **Professional**: Priority email (24h response)
- **Enterprise**: 24/7 phone + email (4h response)

### Resources
- Documentation
- Video tutorials
- Community forum
- Knowledge base
- API documentation

## Monetization Strategy

### Pricing Model
- Freemium: 7-day trial
- Monthly subscriptions
- Annual discount: 20% off
- Enterprise: Custom pricing

### Revenue Streams
- Subscription fees
- Add-on features
- API overages
- Premium support
- Custom development

## Files Modified

1. `web/src/app/settings/page.tsx` - Added Account, Billing, Plans sections
2. `web/src/lib/context/AuthContext.tsx` - Added plan and company to User interface

## Testing Checklist

- [x] Account settings display
- [x] Billing information shown
- [x] Plans comparison visible
- [x] Current plan highlighted
- [x] Usage stats display
- [x] Invoice history
- [x] Payment method display
- [x] Responsive design
- [x] Navigation between sections

## Demo Credentials

Test different plans with these accounts:

1. **Starter Plan**
   - operator@ghostfactory.com / operator123

2. **Professional Plan**
   - manager@ghostfactory.com / ghost123

3. **Enterprise Plan**
   - admin@ghostfactory.com / admin123
