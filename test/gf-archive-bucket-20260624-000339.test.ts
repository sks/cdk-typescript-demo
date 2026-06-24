import { App, Stack } from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import { {class_name} } from '{lib_import}';

describe('{class_name}', () => {
  it('creates versioned archive bucket with glacier transition', () => {
    const app = new App();
    const stack = new Stack(app, 'TestStack');
    new {class_name}(stack, 'Archive');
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
