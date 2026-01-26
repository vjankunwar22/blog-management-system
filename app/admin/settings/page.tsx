"use client";

import React from "react"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    blogTitle: "My Blog",
    blogDescription: "A personal blog about technology and design",
    postsPerPage: 10,
    requireCommentApproval: true,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setIsSaving(true);
    setSuccess(false);

    // Simulate save
    setTimeout(() => {
      setSuccess(true);
      setIsSaving(false);
      setTimeout(() => setSuccess(false), 3000);
    }, 500);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Settings</h2>
        <p className="text-muted-foreground">Configure your blog settings</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Blog Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Blog Title</Label>
              <Input
                id="title"
                value={settings.blogTitle}
                onChange={(e) =>
                  setSettings({ ...settings, blogTitle: e.target.value })
                }
                disabled={isSaving}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Blog Description</Label>
              <Textarea
                id="description"
                value={settings.blogDescription}
                onChange={(e) =>
                  setSettings({ ...settings, blogDescription: e.target.value })
                }
                disabled={isSaving}
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Display Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="perPage">Posts Per Page</Label>
              <Input
                id="perPage"
                type="number"
                value={settings.postsPerPage}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    postsPerPage: parseInt(e.target.value),
                  })
                }
                disabled={isSaving}
                min={1}
                max={50}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Comment Moderation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.requireCommentApproval}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    requireCommentApproval: e.target.checked,
                  })
                }
                disabled={isSaving}
              />
              <span>Require approval before publishing comments</span>
            </label>
          </CardContent>
        </Card>

        {success && (
          <div className="flex gap-2 rounded-lg bg-green-100 p-4 text-sm text-green-800">
            <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
            <p>Settings saved successfully!</p>
          </div>
        )}

        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Settings"}
        </Button>
      </form>
    </div>
  );
}
