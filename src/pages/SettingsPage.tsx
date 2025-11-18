import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useAppStore } from '@/store/useAppStore';
import { Settings, Moon, Sun, Monitor, Type, Trash2, Download } from 'lucide-react';
import { Theme } from '@/types';

export default function SettingsPage() {
  const { settings, updateSettings, resetProgress, progress } = useAppStore();

  const handleThemeChange = (theme: Theme) => {
    updateSettings({ theme });
  };

  const handleFontSizeChange = (fontSize: 'small' | 'medium' | 'large') => {
    updateSettings({ fontSize });
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all your progress? This cannot be undone.')) {
      resetProgress();
    }
  };

  const totalCompleted =
    progress.screeningsCompleted.length +
    progress.vaccinesCompleted.length +
    progress.counselingCompleted.length +
    progress.prenatalCompleted.length +
    progress.casesCompleted.length;

  const totalAssessments = progress.assessmentScores.length;
  const correctAssessments = progress.assessmentScores.filter((s) => s.correct).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center space-x-2">
          <Settings className="h-8 w-8" />
          <span>Settings</span>
        </h1>
        <p className="text-muted-foreground mt-2">
          Customize your learning experience
        </p>
      </div>

      {/* Appearance Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Customize how Prevention Pro looks</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Theme Selection */}
          <div className="space-y-3">
            <label className="text-sm font-semibold">Theme</label>
            <div className="grid grid-cols-3 gap-3">
              <Button
                variant={settings.theme === 'light' ? 'default' : 'outline'}
                onClick={() => handleThemeChange('light')}
                className="flex items-center space-x-2"
              >
                <Sun className="h-4 w-4" />
                <span>Light</span>
              </Button>
              <Button
                variant={settings.theme === 'dark' ? 'default' : 'outline'}
                onClick={() => handleThemeChange('dark')}
                className="flex items-center space-x-2"
              >
                <Moon className="h-4 w-4" />
                <span>Dark</span>
              </Button>
              <Button
                variant={settings.theme === 'system' ? 'default' : 'outline'}
                onClick={() => handleThemeChange('system')}
                className="flex items-center space-x-2"
              >
                <Monitor className="h-4 w-4" />
                <span>System</span>
              </Button>
            </div>
          </div>

          {/* Font Size Selection */}
          <div className="space-y-3">
            <label className="text-sm font-semibold flex items-center space-x-2">
              <Type className="h-4 w-4" />
              <span>Font Size</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              <Button
                variant={settings.fontSize === 'small' ? 'default' : 'outline'}
                onClick={() => handleFontSizeChange('small')}
              >
                Small
              </Button>
              <Button
                variant={settings.fontSize === 'medium' ? 'default' : 'outline'}
                onClick={() => handleFontSizeChange('medium')}
              >
                Medium
              </Button>
              <Button
                variant={settings.fontSize === 'large' ? 'default' : 'outline'}
                onClick={() => handleFontSizeChange('large')}
              >
                Large
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* App Settings */}
      <Card>
        <CardHeader>
          <CardTitle>App Settings</CardTitle>
          <CardDescription>Configure app behavior</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <label className="text-sm font-semibold">Notifications</label>
              <p className="text-sm text-muted-foreground">
                Receive reminders and updates
              </p>
            </div>
            <Switch
              checked={settings.notifications}
              onCheckedChange={(checked) => updateSettings({ notifications: checked })}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <label className="text-sm font-semibold">Offline Mode</label>
              <p className="text-sm text-muted-foreground">
                Download content for offline access
              </p>
            </div>
            <Switch
              checked={settings.offlineMode}
              onCheckedChange={(checked) => updateSettings({ offlineMode: checked })}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <label className="text-sm font-semibold">Accessibility Mode</label>
              <p className="text-sm text-muted-foreground">
                Enhanced accessibility features
              </p>
            </div>
            <Switch
              checked={settings.accessibilityMode}
              onCheckedChange={(checked) => updateSettings({ accessibilityMode: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Your Progress</CardTitle>
          <CardDescription>Overview of your learning journey</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Items Completed</p>
              <p className="text-2xl font-bold">{totalCompleted}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Assessments Taken</p>
              <p className="text-2xl font-bold">{totalAssessments}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Correct Answers</p>
              <p className="text-2xl font-bold">
                {totalAssessments > 0
                  ? `${Math.round((correctAssessments / totalAssessments) * 100)}%`
                  : 'N/A'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>Manage your app data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full justify-start" disabled>
            <Download className="h-4 w-4 mr-2" />
            Export Progress Data (Coming Soon)
          </Button>

          <Button
            variant="destructive"
            className="w-full justify-start"
            onClick={handleResetProgress}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Reset All Progress
          </Button>
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardHeader>
          <CardTitle>About Prevention Pro</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>Version 1.0.0</p>
          <p>
            Prevention Pro is an educational tool designed to help medical students, residents,
            and clinicians learn and master preventive medicine guidelines.
          </p>
          <p className="font-semibold">Evidence Sources:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>U.S. Preventive Services Task Force (USPSTF)</li>
            <li>Advisory Committee on Immunization Practices (ACIP/CDC)</li>
            <li>American College of Obstetricians and Gynecologists (ACOG)</li>
          </ul>
          <p className="text-xs mt-4">
            This app is for educational purposes only and should not replace clinical judgment
            or official guidelines.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
