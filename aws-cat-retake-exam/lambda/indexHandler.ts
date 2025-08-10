const AWS = require('aws-sdk');
const ddb = new AWS.DynamoDB.DocumentClient();
const sns = new AWS.SNS();

exports.handler = async (event) => {
  console.log('Incoming event:', event);

  const { catId, savedUrl } = JSON.parse(event.body);

  // Save to DynamoDB
  await ddb.put({
    TableName: process.env.TABLE_NAME,
    Item: { PK: 'FAVORITE', catId, savedUrl }
  }).promise();

  // Publish to SNS
  await sns.publish({
    TopicArn: process.env.TOPIC_ARN,
    Message: `You have a new favorite cat!\n\n${savedUrl}`
  }).promise();

  return {
    statusCode: 200,
    headers: { 'Access-Control-Allow-Origin': '*' },
    body: JSON.stringify({ message: 'Cat saved and notification sent!' })
  };
};
