'use client';

import { toast } from 'sonner';
import {
  MessageSquare,
  AlertTriangle,
  User,
  Calculator,
  Radio,
} from 'lucide-react';
import { CollapsibleSection } from '@/components/CollapsibleSection';
import { ActionButton } from '@/components/ActionButton';
import { apiClient } from '@/lib/api-client';

export default function TestPage() {
  // Test 1: Hello World
  const testHelloWorld = async () => {
    const { data, error } = await apiClient('/api/hello');
    if (error) {
      toast.error(`Hello World Failed: ${error}`);
    } else {
      toast.success(`${data.message}`);
    }
  };

  // Test 2: Error Simulation
  const testError = async (errorType: string) => {
    const { error } = await apiClient(`/api/error?type=${errorType}`);
    if (error) {
      toast.error(`Error logged successfully: ${error}`);
    }
  };

  // Test 3: Create random User
  const testCreateUser = async () => {
    const { data, error } = await apiClient('/api/user', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
      }),
    });
    if (error) {
      toast.error(`User Creation Failed: ${error}`);
    } else {
      toast.success(`User created: ${data.user.name} (${data.user.email})`);
    }
  };

  // Test 4: Calculator (math operations using randomly generated numbers)
  const testCalculation = async (operation: string) => {
    const a = Math.floor(Math.random() * 100);
    const b = Math.floor(Math.random() * 50) + 1;
    
    const { data, error } = await apiClient(
      `/api/calculate?operation=${operation}&a=${a}&b=${b}`
    );
    
    if (error) {
      toast.error(`Calculation Failed: ${error}`);
    } else {
      toast.success(`${data.formula}`);
    }
  };

  // Test 5: Echo
  const testEcho = async () => {
    const payload = {
      message: 'Test message',
      timestamp: Date.now(),
      nested: { value: 'deep data' },
      // Test sensitive data redaction (password, api key etc)
      password: 'should_be_redacted',
      token: 'secret_token_123',
    };
    
    const { data, error } = await apiClient('/api/echo', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    
    if (error) {
      toast.error(`Echo Failed: ${error}`);
    } else {
      toast.success(`Echo received (${data.bodySize} bytes)`);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-xl font-semibold text-gray-900 mb-2">
            LogSentinel SDK Test Suite
          </h1>
          <p className="text-sm text-gray-600">
            Click on each section to test different API endpoints. 
            Each request is automatically logged by the LogSentinel SDK.
          </p>
          <div className="mt-3 p-3 bg-blue-50 rounded-md">
            <p className="text-xs text-blue-900">
              <strong>SDK Status:</strong> Active • All API routes wrapped with{' '}
              <code className="bg-blue-100 px-1 rounded">withLogSentinel()</code>
            </p>
          </div>
        </div>

        {/* Test Sections */}
        <div className="space-y-3">
          {/* Test 1: Hello World */}
          <CollapsibleSection
            title="Hello World"
            description="Simple GET request returning JSON"
            icon={<MessageSquare className="w-5 h-5" />}
          >
            <ActionButton onClick={testHelloWorld} label="Send Hello World" />
          </CollapsibleSection>

          {/* Test 2: Error Simulator */}
          <CollapsibleSection
            title="Error Simulator"
            description="Test error logging and stack trace capture"
            icon={<AlertTriangle className="w-5 h-5" />}
          >
            <div className="flex gap-2 flex-wrap">
              <ActionButton
                onClick={() => testError('generic')}
                label="Generic Error"
                variant="danger"
              />
              <ActionButton
                onClick={() => testError('timeout')}
                label="Timeout Error"
                variant="danger"
              />
              <ActionButton
                onClick={() => testError('validation')}
                label="Validation Error"
                variant="danger"
              />
            </div>
          </CollapsibleSection>

          {/* Test 3: User Generator */}
          <CollapsibleSection
            title="User Generator"
            description="POST request with body  (This creates random user)"
            icon={<User className="w-5 h-5" />}
          >
            <ActionButton onClick={testCreateUser} label="Create Random User" />
          </CollapsibleSection>

          {/* Test 4: Calculator */}
          <CollapsibleSection
            title="Calculator"
            description="Arithmetic operations with query parameters"
            icon={<Calculator className="w-5 h-5" />}
          >
            <div className="flex gap-2 flex-wrap">
              <ActionButton
                onClick={() => testCalculation('add')}
                label="Addition"
                variant="secondary"
              />
              <ActionButton
                onClick={() => testCalculation('subtract')}
                label="Subtraction"
                variant="secondary"
              />
              <ActionButton
                onClick={() => testCalculation('multiply')}
                label="Multiplication"
                variant="secondary"
              />
              <ActionButton
                onClick={() => testCalculation('divide')}
                label="Division"
                variant="secondary"
              />
            </div>
          </CollapsibleSection>

          {/* Test 5: Echo Request */}
          <CollapsibleSection
            title="Echo Request"
            description="Test body sanitization and size limits"
            icon={<Radio className="w-5 h-5" />}
          >
            <ActionButton onClick={testEcho} label="Send Echo Request" />
          </CollapsibleSection>
        </div>
      </div>
    </main>
  );
}
