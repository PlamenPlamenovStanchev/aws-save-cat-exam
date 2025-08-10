import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as sns from 'aws-cdk-lib/aws-sns';
import * as sns_subscriptions from 'aws-cdk-lib/aws-sns-subscriptions';
import { Construct } from 'constructs';
import path from 'path';

export class AwsCatRetakeExamStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB
    const table = new dynamodb.Table(this, 'FavoriteCatTable', {
      partitionKey: { name: 'PK', type: dynamodb.AttributeType.STRING },
    });

    // SNS Topic
    const topic = new sns.Topic(this, 'NewCatTopic', {
      displayName: 'Lydia Favorite Cat Notifications'
    });

    // Email subscription (Lydia will need to confirm)
    topic.addSubscription(new sns_subscriptions.EmailSubscription('lydia@example.com'));

    // Lambda
    const fn = new lambda.Function(this, 'SaveCatFunction', {
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: 'index.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TABLE_NAME: table.tableName,
        TOPIC_ARN: topic.topicArn
      }
    });

    table.grantReadWriteData(fn);
    topic.grantPublish(fn);

    // API Gateway
    const api = new apigateway.RestApi(this, 'CatApi', {
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS
      }
    });

    api.root.addResource('saveCat').addMethod('POST', new apigateway.LambdaIntegration(fn));
  }
}
