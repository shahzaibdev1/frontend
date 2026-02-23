export const cognitoAuthConfig = {
  authority: process.env.NEXT_PUBLIC_COGNITO_AUTHORITY as string,
  client_id: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID as string,
  redirect_uri: process.env.NEXT_PUBLIC_COGNITO_REDIRECT_URI as string,
  response_type: process.env.NEXT_PUBLIC_COGNITO_RESPONSE_TYPE as string,
  scope: process.env.NEXT_PUBLIC_COGNITO_SCOPE as string,
};