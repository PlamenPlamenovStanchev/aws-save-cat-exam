
Lydia's Favorite Cat — AWS CDK + SNS + Lambda (TypeScript)

What this does
- Static frontend shows random cats from https://cataas.com
- "Save cat" calls a REST endpoint (API Gateway) -> Lambda
- Lambda stores the single favorite in DynamoDB (PK = "FAVORITE")
- Lambda publishes a notification to an SNS topic
- SNS emails Lydia (recipient must confirm subscription)
- Infrastructure defined in AWS CDK (TypeScript)
- CI/CD via GitHub Actions with deploy
- Snapshot test for the CDK stack included

Deployment (local)
1. `npm intsall`, (for dependencies)
2. `npm run build`
3. `npm run synth`
4. `npm run deploy`


Important: SNS email confirmation
- After stack deploy, the SNS subscription will send a confirmation email to the specified address.
- The recipient must click the confirmation link to start receiving emails.

Cost estimate (eu-central-1, 3,000,000 saves/month)
See calculations in documentation; approximate monthly cost ≈ $9.00 (API Gateway + Lambda + DynamoDB + SNS publishes). SNS email delivery is free for this use case. Costs exclude free tier.

Testing
- `npm test` runs Jest snapshot tests (first run creates snapshot).
- CI will run lint, build, test before deploying.

Notes & Troubleshooting
- If you see `AccessDenied` errors, ensure the deploy IAM user has required rights or run `cdk deploy` with an admin user.
- If no email arrives, check the SNS subscription: the recipient must confirm.
- CORS is enabled on the API (all origins + methods) via `defaultCorsPreflightOptions`. Adjust for production.

To publish:
- Initialize a Git repo, commit, push to GitHub.
- Add AWS credentials in repo Secrets as `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`.



