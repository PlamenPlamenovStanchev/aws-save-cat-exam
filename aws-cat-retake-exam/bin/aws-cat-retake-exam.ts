#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { AwsCatRetakeExamStack } from '../lib/aws-cat-retake-exam-stack';

const app = new cdk.App();
new AwsCatRetakeExamStack(app, 'AwsCatRetakeExamStack', {

});