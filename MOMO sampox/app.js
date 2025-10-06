const express = require("express");
const cors = require("cors");
const axios = require("axios");
const crypto = require("crypto");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const accessKey = 'F8BBA842ECF85';
const secretKey = 'K951B6PE1waDMi640xX08PD3vg6EkVlz';
const partnerCode = 'MOMO';
const redirectUrl = 'https://bookas.vn';//URL THANH toán xong MOMO chuyển về đây
const ipnUrl = 'https://1521-14-244-118-99.ngrok-free.app/callback';//URL nhận callback
const requestType = "payWithMethod";
const autoCapture = true;
const lang = 'vi';

app.post("/payment", async (req, res) => {
    //nhận từ FE
    const { amount, orderInfo } = req.body;

    if (!amount) return res.status(400).json({ message: "Missing amount" });

    const orderId = partnerCode + new Date().getTime();//sinh mã tự động
    const requestId = orderId;
    const extraData = '';
    const orderGroupId = '';

    const rawSignature = 
        `accessKey=${accessKey}&amount=${amount}&extraData=${extraData}&ipnUrl=${ipnUrl}` +
        `&orderId=${orderId}&orderInfo=${orderInfo || 'Thanh toán đơn hàng'}` +
        `&partnerCode=${partnerCode}&redirectUrl=${redirectUrl}&requestId=${requestId}&requestType=${requestType}`;

    const signature = crypto.createHmac('sha256', secretKey)
        .update(rawSignature)
        .digest('hex');

    const requestBody = JSON.stringify({
        partnerCode,
        partnerName: "Test",
        storeId: "MomoTestStore",
        requestId,
        amount,
        orderId,
        orderInfo: orderInfo || 'Thanh toán đơn hàng',
        redirectUrl,
        ipnUrl,
        lang,
        requestType,
        autoCapture,
        extraData,
        orderGroupId,
        signature
    });

    try {
        const result = await axios.post("https://test-payment.momo.vn/v2/gateway/api/create", requestBody, {
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const { payUrl } = result.data;

        return res.status(200).json({
            ...result.data,
            qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(payUrl)}`
        });
    } catch (error) {
        console.error(error.response?.data || error.message);
        return res.status(500).json({ message: "Server error", detail: error.message });
    }
});


// app.post("/callback", (req, res) => {
//     console.log("Callback data::", req.body);
//     return res.status(200).json(req.body);
// });

//thêm từ đây
app.post("/callback", (req, res) => {
    const callbackData = req.body;
    console.log("Callback data:", callbackData);

    const {
        partnerCode,
        orderId,
        requestId,
        amount,
        orderInfo,
        orderType,
        transId,
        resultCode,
        message,
        payType,
        responseTime,
        extraData,
        signature
    } = callbackData;

    // Tạo lại chữ ký từ dữ liệu nhận được (theo tài liệu Momo)
    const rawSignature = 
        `accessKey=${accessKey}&amount=${amount}&extraData=${extraData}&message=${message}` +
        `&orderId=${orderId}&orderInfo=${orderInfo}&orderType=${orderType}` +
        `&partnerCode=${partnerCode}&payType=${payType}&requestId=${requestId}` +
        `&responseTime=${responseTime}&resultCode=${resultCode}&transId=${transId}`;

    const serverSignature = crypto.createHmac('sha256', secretKey)
        .update(rawSignature)
        .digest('hex');

    // So sánh chữ ký để xác thực callback
    if (serverSignature !== signature) {
        console.error("Invalid signature in callback");
        return res.status(400).json({ message: "Invalid signature" });
    }

    // TODO: Thực hiện lưu trạng thái giao dịch vào database ở đây
    // Ví dụ (giả sử bạn có bảng hoa_don):
    /*
        UPDATE hoa_don
        SET trang_thai = resultCode == 0 ? 'PAID' : 'FAILED'
        WHERE ma_don_hang = orderId
    */

    console.log("✅ Thanh toán hợp lệ. Cập nhật trạng thái đơn hàng:", orderId);

    // Trả phản hồi về cho MOMO
    return res.status(200).json({
        partnerCode,
        orderId,
        requestId,
        resultCode: 0,
        message: "Confirm success"
    });
});

//đến đây
app.post("/payment/transaction-status", async (req, res) => {
    const { orderId, requestId } = req.body;
    if (!orderId || !requestId) return res.status(400).json({ message: "Missing orderId or requestId" });

    const rawSignature = `accessKey=${accessKey}&orderId=${orderId}&partnerCode=${partnerCode}&requestId=${requestId}`;

    const signature = crypto.createHmac('sha256', secretKey)
        .update(rawSignature)
        .digest('hex');

    const requestBody = JSON.stringify({
        partnerCode,
        requestId,
        orderId,
        signature,
        lang: 'vi'
    });

    try {
        const result = await axios.post("https://test-payment.momo.vn/v2/gateway/api/query", requestBody, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return res.status(200).json(result.data);
    } catch (error) {
        console.error(error.response?.data || error.message);
        return res.status(500).json({ message: "Server error", detail: error.message });
    }
});

app.listen(4000, () => {
    console.log("Server running on port 4000");
});
