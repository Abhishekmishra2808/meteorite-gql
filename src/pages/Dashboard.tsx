import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GET_USERS } from '@/graphql/queries';
import { CREATE_USER_DB, UPDATE_USER_DB, DELETE_USER_DB } from '@/graphql/mutations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Plus, Edit, Trash2, X, LogOut } from 'lucide-react';

interface User {
  documentId: string;
  Name: string;
  email: string;
  phone: string;
  is_active: boolean;
  createdAt: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    Name: '',
    email: '',
    phone: '',
    is_active: true,
  });

  const { data, loading, error, refetch } = useQuery(GET_USERS);

  const [createUser] = useMutation(CREATE_USER_DB, {
    onCompleted: () => {
      refetch();
      resetForm();
    },
  });

  const [updateUser] = useMutation(UPDATE_USER_DB, {
    onCompleted: () => {
      refetch();
      resetForm();
    },
  });

  const [deleteUser] = useMutation(DELETE_USER_DB, {
    onCompleted: () => {
      refetch();
    },
  });

  const resetForm = () => {
    setFormData({ Name: '', email: '', phone: '', is_active: true });
    setShowForm(false);
    setEditingUser(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      updateUser({
        variables: {
          documentId: editingUser.documentId,
          Name: formData.Name,
          email: formData.email,
          phone: parseInt(formData.phone),
          is_active: formData.is_active,
        },
      });
    } else {
      createUser({
        variables: {
          Name: formData.Name,
          email: formData.email,
          phone: parseInt(formData.phone),
          is_active: formData.is_active,
        },
      });
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      Name: user.Name,
      email: user.email,
      phone: user.phone,
      is_active: user.is_active,
    });
    setShowForm(true);
  };

  const handleDelete = (documentId: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      deleteUser({ variables: { documentId } });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xl"
        >
          Loading...
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-6 border-destructive">
          <p className="text-destructive">Error: {error.message}</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto space-y-6"
      >
        {/* Header */}
        <Card className="border-foreground/20 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-3xl">User Database - Dashboard</CardTitle>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="cursor-pointer"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Add/Edit Form */}
        {showForm ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="border-foreground/20 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    {editingUser ? 'Edit User' : 'Add New User'}
                  </CardTitle>
                  <Button onClick={resetForm} variant="ghost" size="sm" className="cursor-pointer">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        value={formData.Name}
                        onChange={(e) =>
                          setFormData({ ...formData, Name: e.target.value })
                        }
                        required
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="is_active">Status</Label>
                      <select
                        id="is_active"
                        value={formData.is_active ? 'true' : 'false'}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            is_active: e.target.value === 'true',
                          })
                        }
                        className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
                      >
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="cursor-pointer">
                      {editingUser ? 'Update User' : 'Create User'}
                    </Button>
                    <Button type="button" variant="outline" onClick={resetForm} className="cursor-pointer">
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <Button onClick={() => setShowForm(true)} className="cursor-pointer">
            <Plus className="mr-2 h-4 w-4" />
            Add New User
          </Button>
        )}

        {/* Users Table */}
        <Card className="border-foreground/20 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>User Database</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border border-foreground/20">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.userDbs?.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-muted-foreground">
                        No users found. Add your first user!
                      </TableCell>
                    </TableRow>
                  ) : (
                    data?.userDbs?.map((user: User) => (
                      <TableRow key={user.documentId}>
                        <TableCell className="font-medium">{user.Name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.phone}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              user.is_active
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-red-500/20 text-red-400'
                            }`}
                          >
                            {user.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </TableCell>
                        <TableCell>
                          {new Date(user.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              onClick={() => handleEdit(user)}
                              variant="ghost"
                              size="sm"
                              className="cursor-pointer"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              onClick={() => handleDelete(user.documentId)}
                              variant="ghost"
                              size="sm"
                              className="text-destructive hover:text-destructive cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
