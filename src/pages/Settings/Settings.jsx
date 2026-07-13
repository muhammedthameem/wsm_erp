import React from 'react';
import { motion } from 'framer-motion';
import { MainLayout } from '../../layouts';
import { Card, Button, Input } from '../../components';
import { Bell, Code, Palette, ShieldCheck } from 'lucide-react';

const Settings = () => {
  const settingsSections = [
    {
      icon: ShieldCheck,
      title: 'Company Profile',
      description: 'Manage company information and settings',
      action: 'Edit',
    },
    {
      icon: Palette,
      title: 'Invoice Settings',
      description: 'Configure invoice templates and format',
      action: 'Configure',
    },
    {
      icon: Bell,
      title: 'Notifications',
      description: 'Set up email and SMS alerts',
      action: 'Setup',
    },
    {
      icon: Code,
      title: 'Tax & Currency',
      description: 'Configure tax rates and currency settings',
      action: 'Configure',
    },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage your system configuration</p>
          </div>
        </motion.div>

        {/* Settings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {settingsSections.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-primary-600 dark:text-primary-400" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">{section.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{section.description}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    {section.action}
                  </Button>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Security Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Change Password</h2>
            <div className="space-y-4 max-w-md">
              <Input label="Current Password" type="password" />
              <Input label="New Password" type="password" />
              <Input label="Confirm Password" type="password" />
              <Button variant="primary">Update Password</Button>
            </div>
          </Card>
        </motion.div>

        {/* Backup Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Backup & Restore</h2>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400">Last backup: 2 hours ago</p>
              </div>
              <div className="flex gap-4">
                <Button variant="primary">Create Backup</Button>
                <Button variant="secondary">Restore</Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default Settings;
