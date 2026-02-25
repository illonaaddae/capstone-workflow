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
import { render, screen, fireEvent } from '@testing-library/react';
import { UserCard } from './UserCard';

describe('UserCard', () => {
  // 1. Rendering with default props & required props validation
  it('renders with required props and defaults for optional ones', () => {
    const handleClick = jest.fn();
    render(<UserCard name="Default Name" role="Default Role" onClick={handleClick} />);
    
    expect(screen.getByText('Default Name')).toBeInTheDocument();
    expect(screen.getByText('Default Role')).toBeInTheDocument();
    // Default isOnline is false, so button should show 'Send Email'
    expect(screen.getByRole('button', { name: /send email/i })).toBeInTheDocument();
  });

  // 3. Each use case scenario from the JSON
  describe('Use Cases', () => {
    it('renders Basic Usage (Offline)', () => {
      const handleClick = jest.fn();
      render(
        <UserCard 
          name="Jane Doe" 
          role="Software Engineer" 
          isOnline={false} 
          onClick={handleClick} 
        />
      );
      
      expect(screen.getByText('Jane Doe')).toBeInTheDocument();
      expect(screen.getByText('Software Engineer')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /send email/i })).toBeInTheDocument();
    });

    it('renders Active Usage (Online)', () => {
      const handleClick = jest.fn();
      render(
        <UserCard 
          name="John Smith" 
          role="Product Manager" 
          isOnline={true} 
          onClick={handleClick} 
        />
      );
      
      expect(screen.getByText('John Smith')).toBeInTheDocument();
      expect(screen.getByText('Product Manager')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /chat now/i })).toBeInTheDocument();
    });

    it('renders Edge Case (Empty Strings)', () => {
      const handleClick = jest.fn();
      const { container } = render(
        <UserCard 
          name="" 
          role="" 
          isOnline={false} 
          onClick={handleClick} 
        />
      );
      
      expect(screen.getByRole('button', { name: /send email/i })).toBeInTheDocument();
      // Ensure the component renders without crashing even with empty strings
      expect(container.firstChild).toBeInTheDocument();
    });

    it('renders Long Content (Responsive/Layout Stress Test)', () => {
      const handleClick = jest.fn();
      render(
        <UserCard 
          name="Alexander Maximilian von Patterson III" 
          role="Senior Principal Infrastructure and Security Architect Specialist" 
          isOnline={true} 
          onClick={handleClick} 
        />
      );
      
      expect(screen.getByText('Alexander Maximilian von Patterson III')).toBeInTheDocument();
      expect(screen.getByText('Senior Principal Infrastructure and Security Architect Specialist')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /chat now/i })).toBeInTheDocument();
    });

    it('renders Missing Optional Prop (Default State)', () => {
      const handleClick = jest.fn();
      render(
        <UserCard 
          name="Sarah Connor" 
          role="Resistance Leader" 
          onClick={handleClick} 
        />
      );
      
      expect(screen.getByText('Sarah Connor')).toBeInTheDocument();
      expect(screen.getByText('Resistance Leader')).toBeInTheDocument();
      // Should default to offline state
      expect(screen.getByRole('button', { name: /send email/i })).toBeInTheDocument();
    });
  });

  // 4. Accessibility concerns from the JSON
  describe('Accessibility and Interactions', () => {
    it('executes the onClick callback when button is clicked', () => {
      const handleClick = jest.fn();
      render(<UserCard name="Test User" role="Tester" onClick={handleClick} />);
      
      const button = screen.getByRole('button', { name: /send email/i });
      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('renders heading as an h3 element to maintain document outline', () => {
      render(<UserCard name="Heading User" role="Tester" onClick={() => {}} />);
      const heading = screen.getByRole('heading', { level: 3, name: 'Heading User' });
      expect(heading).toBeInTheDocument();
    });
  });

  // 5. Edge cases
  describe('Edge Cases', () => {
    it('handles missing required props gracefully (if prop spreading or error boundaries exist)', () => {
      // In a real environment, you might test that PropTypes warnings are fired,
      // or that the component doesn't hard-crash when rendered with undefined.
      // Here we merely ensure it renders the fallback structures.
      const { container } = render(<UserCard />);
      expect(container.firstChild).toBeInTheDocument();
    });
  });
});
