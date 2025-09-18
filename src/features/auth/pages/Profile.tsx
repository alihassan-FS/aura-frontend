import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const Profile = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Your account information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="text-lg font-medium">Name</h3>
            <p className="text-gray-600">{user.name}</p>
          </div>
          
          <div>
            <h3 className="text-lg font-medium">Email</h3>
            <p className="text-gray-600">{user.email}</p>
            {!user.is_email_verified && (
              <p className="text-sm text-orange-600">Email not verified</p>
            )}
          </div>
          
          <div>
            <h3 className="text-lg font-medium">Roles</h3>
            <p className="text-gray-600">{user.roles.join(', ')}</p>
          </div>
          
          <div>
            <h3 className="text-lg font-medium">Tenant</h3>
            <p className="text-gray-600">{user.tenant_id}</p>
          </div>
          
          <Button onClick={logout} variant="outline">
            Sign out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};