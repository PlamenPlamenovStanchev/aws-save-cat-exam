import * as cdk from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import { AwsCatRetakeExamStack } from '../lib/aws-cat-retake-exam-stack';

test('Snapshot of Stack', () => {
  const app = new cdk.App();
  const stack = new AwsCatRetakeExamStack(app, 'TestStack');

  const template = Template.fromStack(stack);
  expect(template.toJSON()).toMatchSnapshot();
});

