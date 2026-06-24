import { App, Stack } from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import { GfArchiveBucket20260624132848 } from '../lib/gf-archive-bucket-20260624-132848';

describe('GfArchiveBucket20260624132848', () => {
  it('creates versioned archive bucket with glacier transition', () => {
    const app = new App();
    const stack = new Stack(app, 'TestStack');
    new GfArchiveBucket20260624132848(stack, 'Archive');
    const template = Template.fromStack(stack);
    template.resourceCountIs('AWS::S3::Bucket', 1);
    template.hasResourceProperties('AWS::S3::Bucket', {
      VersioningConfiguration: { Status: 'Enabled' },
      LifecycleConfiguration: {
        Rules: [{ Transitions: [{ StorageClass: 'GLACIER', TransitionInDays: 90 }] }],
      },
    });
  });
});
