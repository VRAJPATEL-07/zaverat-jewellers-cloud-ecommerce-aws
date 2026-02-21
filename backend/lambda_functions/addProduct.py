import boto3
import json

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Products')

def lambda_handler(event, context):
    data = json.loads(event['body'])

    table.put_item(Item=data)

    return {
        'statusCode': 200,
        'body': json.dumps("Product Added")
    }