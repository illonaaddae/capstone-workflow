/* 
{
  "componentName": "UserCard",
  "description": "A profile summary card that displays user information and provides a contextual action button based on online status.",
  "props": [
    {
      "name": "name",
      "type": "string",
      "required": true,
      "defaultValue": null,
      "description": "The full name of the user to be displayed in the heading."
    },
    {
      "name": "role",
      "type": "string",
      "required": true,
      "defaultValue": null,
      "description": "The professional title or job role of the user."
    },
    {
      "name": "isOnline",
      "type": "boolean",
      "required": false,
      "defaultValue": "false",
      "description": "Determines the visual state of the button and the call-to-action text."
    },
    {
      "name": "onClick",
      "type": "function",
      "required": true,
      "defaultValue": null,
      "description": "Callback function executed when the 'Chat Now' or 'Send Email' button is clicked."
    }
  ],
  "useCases": [
    {
      "scenario": "Basic Usage (Offline)",
      "propsExample": {
        "name": "Jane Doe",
        "role": "Software Engineer",
        "isOnline": false,
        "onClick": "() => console.log('Email sent')"
      }
    },
    {
      "scenario": "Active Usage (Online)",
      "propsExample": {
        "name": "John Smith",
        "role": "Product Manager",
        "isOnline": true,
        "onClick": "() => console.log('Chat opened')"
      }
    },
    {
      "scenario": "Edge Case (Empty Strings)",
      "propsExample": {
        "name": "",
        "role": "",
        "isOnline": false,
        "onClick": "() => {}"
      }
    },
    {
      "scenario": "Long Content (Responsive/Layout Stress Test)",
      "propsExample": {
        "name": "Alexander Maximilian von Patterson III",
        "role": "Senior Principal Infrastructure and Security Architect Specialist",
        "isOnline": true,
        "onClick": "() => {}"
      }
    },
    {
      "scenario": "Missing Optional Prop (Default State)",
      "propsExample": {
        "name": "Sarah Connor",
        "role": "Resistance Leader",
        "onClick": "() => {}"
      }
    }
  ],
  "accessibilityConcerns": [
    "The <h3> heading may violate document outline levels if not used within a logical heading hierarchy.",
    "Button text changes based on 'isOnline' state; ensure screen readers announce the state change if it updates dynamically.",
    "Color contrast for the white text on 'bg-green-500' and 'bg-gray-400' should be verified against WCAG AA standards.",
    "The button lacks an aria-label which might be needed if the 'name' and 'role' context isn't sufficient for screen reader users to understand the target of the action."
  ]
}
*/

import React from 'react';
import { UserCard } from './UserCard';

export default {
  title: 'Components/UserCard',
  component: UserCard,
  argTypes: {
    name: { control: 'text' },
    role: { control: 'text' },
    isOnline: { control: 'boolean' },
    onClick: { action: 'clicked' }
  }
};

export const BasicUsageOffline = {
  name: 'Basic Usage (Offline)',
  args: {
    name: 'Jane Doe',
    role: 'Software Engineer',
    isOnline: false,
    onClick: () => console.log('Email sent')
  }
};

export const ActiveUsageOnline = {
  name: 'Active Usage (Online)',
  args: {
    name: 'John Smith',
    role: 'Product Manager',
    isOnline: true,
    onClick: () => console.log('Chat opened')
  }
};

export const EdgeCaseEmptyStrings = {
  name: 'Edge Case (Empty Strings)',
  args: {
    name: '',
    role: '',
    isOnline: false,
    onClick: () => {}
  }
};

export const LongContentStressTest = {
  name: 'Long Content (Responsive/Layout Stress Test)',
  args: {
    name: 'Alexander Maximilian von Patterson III',
    role: 'Senior Principal Infrastructure and Security Architect Specialist',
    isOnline: true,
    onClick: () => {}
  }
};

export const MissingOptionalProp = {
  name: 'Missing Optional Prop (Default State)',
  args: {
    name: 'Sarah Connor',
    role: 'Resistance Leader',
    onClick: () => {}
  }
};
