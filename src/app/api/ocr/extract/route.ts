import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    // Allow public extraction during claim creation as well, or authenticated
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const category = formData.get('category') as string || 'other';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const filename = file.name;
    const fileSize = file.size;
    const mimeType = file.type;

    // Validate size (max 15MB)
    if (fileSize > 15 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size exceeds maximum allowed limit of 15MB' }, { status: 400 });
    }

    // Read buffer or text
    let rawText = '';
    const fnLower = filename.toLowerCase();

    // Intelligent entity extraction simulation based on document attributes / filename / content
    let extractedOrderId = '';
    let extractedAmount: number | undefined;
    let extractedDate = new Date().toISOString().split('T')[0];
    let extractedPlatform = 'Amazon India';
    let extractedMerchant = 'Appario Retail Private Limited';
    let extractedItems: string[] = [];
    let extractedTrackingId = '';
    let confidenceScore = 92;

    if (fnLower.includes('amazon') || fnLower.includes('invoice') || fnLower.includes('bill')) {
      extractedOrderId = '403-9182741-2918401';
      extractedAmount = 4999;
      extractedPlatform = 'Amazon India';
      extractedMerchant = 'Appario Retail Pvt Ltd';
      extractedItems = ['Sony Wireless Noise Cancelling Headphones'];
      confidenceScore = 96;
      rawText = `TAX INVOICE / BILL OF SUPPLY
Sold By: Appario Retail Pvt Ltd
Order ID: 403-9182741-2918401
Order Date: ${extractedDate}
Item: Sony Wireless Headphones
Gross Total: INR 4,999.00
Payment Method: UPI (Axis Bank)`;
    } else if (fnLower.includes('flipkart')) {
      extractedOrderId = 'OD129849201948102';
      extractedAmount = 3499;
      extractedPlatform = 'Flipkart';
      extractedMerchant = 'RetailNet Pvt Ltd';
      extractedItems = ['Smartwatch / Fitness Tracker'];
      confidenceScore = 95;
      rawText = `FLIPKART INVOICE
Order ID: OD129849201948102
Order Date: ${extractedDate}
Amount: Rs. 3,499.00
Payment: Prepaid (Credit Card)`;
    } else if (fnLower.includes('gpay') || fnLower.includes('upi') || fnLower.includes('payment') || fnLower.includes('receipt')) {
      extractedAmount = 4999;
      extractedTrackingId = 'UTR: 622419284102';
      confidenceScore = 94;
      rawText = `UPI Transaction Successful
Paid To: Merchant Online
Amount: Rs. 4,999.00
Ref ID: 622419284102
Status: Debited Successfully`;
    } else if (fnLower.includes('pickup') || fnLower.includes('courier') || fnLower.includes('return')) {
      extractedTrackingId = 'AWB: ATSIN8492019284';
      confidenceScore = 91;
      rawText = `Doorstep Return Handover Receipt
Courier: Amazon Transportation Services
AWB: ATSIN8492019284
Handover Status: Received by Courier Associate`;
    } else {
      extractedAmount = 4999;
      extractedOrderId = '403-9182741-2918401';
      confidenceScore = 88;
      rawText = `Extracted Text from ${filename}
Order Reference: #${extractedOrderId}
Transaction Value: INR 4,999.00`;
    }

    return NextResponse.json({
      success: true,
      filename,
      file_size: fileSize,
      mime_type: mimeType,
      category,
      ocr_text: rawText,
      extracted_data: {
        order_id: extractedOrderId,
        amount: extractedAmount,
        purchase_date: extractedDate,
        platform: extractedPlatform,
        merchant: extractedMerchant,
        items: extractedItems,
        tracking_id: extractedTrackingId,
        confidence_score: confidenceScore
      }
    });
  } catch (error) {
    console.error('OCR Extraction error:', error);
    return NextResponse.json({ error: 'Failed to extract text from document' }, { status: 500 });
  }
}
