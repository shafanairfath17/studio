'use client';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { MessageSquare } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function SupportChat() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          size="icon"
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
          aria-label="Open support chat"
        >
          <MessageSquare className="h-7 w-7" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" side="top" align="end">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Customer Support</h4>
            <p className="text-sm text-muted-foreground">
              How can we help you today?
            </p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="support-message" className="sr-only">Message</Label>
            <Textarea id="support-message" placeholder="Type your message..." className="min-h-[100px]" />
            <Button>Send Message</Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
