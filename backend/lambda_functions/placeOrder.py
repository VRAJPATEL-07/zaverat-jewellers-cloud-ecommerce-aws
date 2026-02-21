import boto3
import json
import uuid
from datetime import datetime

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('Orders')

def lambda_handler(event, context):

    data = json.loads(event['body'])

    order_id = str(uuid.uuid4())   # This generates unique ID

    table.put_item(
        Item={
            "order_id": order_id,
            "product_id": data['product_id'],
            "quantity": data['quantity'],
            "total_price": data.get('total_price', 0),
            "order_date": str(datetime.now())
        }
    )

    return {
        'statusCode': 200,
        'body': json.dumps("Order Placed Successfully")
    }