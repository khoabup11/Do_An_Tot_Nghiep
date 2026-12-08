import React from "react";
import "./PolicyPage.css";

export default function PolicyPage({ type }) {
  const policies = {
    "order-payment": {
      title: "Đặt hàng & Thanh toán",
      heroSubtitle: "Hướng dẫn đặt hàng và các phương thức thanh toán tại DeliCoffee",
      sections: [
        {
          title: "Cách đặt hàng",
          content: [
            "Đặt hàng trực tuyến: Truy cập website, chọn sản phẩm, thêm vào giỏ hàng và tiến hành thanh toán.",
            "Đặt hàng qua điện thoại: Gọi hotline 1900 121 314, nhân viên sẽ hỗ trợ bạn đặt hàng.",
            "Đặt hàng qua Zalo: Nhắn tin đến số 0914 931 123, chúng tôi sẽ phản hồi trong thời gian sớm nhất.",
            "Đặt hàng tại cửa hàng: Đến trực tiếp các cửa hàng DeliCoffee trên toàn quốc."
          ]
        },
        {
          title: "Phương thức thanh toán",
          content: [
            "Thanh toán khi nhận hàng (COD): Thanh toán bằng tiền mặt khi nhận được sản phẩm.",
            "Thanh toán qua PayPal: Thanh toán trực tuyến qua cổng thanh toán PayPal an toàn và tiện lợi.",
            "Thanh toán qua thẻ tín dụng/ghi nợ: Chấp nhận Visa, Mastercard.",
            "Chuyển khoản ngân hàng: Chuyển khoản trực tiếp vào tài khoản ngân hàng của chúng tôi."
          ]
        },
        {
          title: "Xác nhận đơn hàng",
          content: [
            "Sau khi đặt hàng thành công, bạn sẽ nhận được email/SMS xác nhận đơn hàng trong vòng 30 phút.",
            "Đơn hàng sẽ được xử lý trong 24 giờ làm việc (trừ thứ 7, Chủ nhật và ngày lễ).",
            "Nếu có bất kỳ thay đổi nào về đơn hàng, vui lòng liên hệ hotline ngay lập tức."
          ]
        }
      ]
    },
    "shipping": {
      title: "Chính sách vận chuyển",
      heroSubtitle: "Thông tin về dịch vụ giao hàng và phí vận chuyển",
      sections: [
        {
          title: "Phạm vi giao hàng",
          content: [
            "DeliCoffee giao hàng trên toàn quốc.",
            "Khu vực nội thành: Giao hàng trong ngày (nếu đặt hàng trước 12:00).",
            "Khu vực ngoại thành: Giao hàng trong 1-2 ngày làm việc.",
            "Khu vực tỉnh thành khác: Giao hàng trong 2-3 ngày làm việc."
          ]
        },
        {
          title: "Phí vận chuyển",
          content: [
            "Miễn phí vận chuyển cho đơn hàng từ 500.000đ trở lên.",
            "Đơn hàng dưới 500.000đ: Phí vận chuyển từ 30.000đ - 50.000đ tùy khu vực.",
            "Giao hàng nhanh (trong ngày): Phụ thu 20.000đ - 30.000đ.",
            "Giao hàng siêu tốc (2-4 giờ): Phụ thu 50.000đ - 80.000đ (chỉ áp dụng tại một số khu vực)."
          ]
        },
        {
          title: "Thời gian giao hàng",
          content: [
            "Thời gian giao hàng: 8:00 - 20:00 các ngày trong tuần.",
            "Không giao hàng vào Chủ nhật và các ngày lễ.",
            "Nhân viên giao hàng sẽ gọi điện trước khi đến để xác nhận.",
            "Nếu không liên lạc được, đơn hàng sẽ được giao lại vào ngày hôm sau."
          ]
        },
        {
          title: "Kiểm tra hàng hóa",
          content: [
            "Vui lòng kiểm tra kỹ hàng hóa trước khi ký nhận.",
            "Nếu có bất kỳ vấn đề nào (thiếu hàng, sai hàng, hư hỏng), vui lòng từ chối nhận hàng và liên hệ hotline ngay.",
            "Sau khi đã ký nhận, chúng tôi không chịu trách nhiệm về các vấn đề đã được kiểm tra."
          ]
        }
      ]
    },
    "warranty-return": {
      title: "Chính sách bảo hành, đổi trả",
      heroSubtitle: "Quy định về bảo hành và đổi trả sản phẩm",
      sections: [
        {
          title: "Điều kiện đổi trả",
          content: [
            "Đổi trả trong vòng 7 ngày kể từ ngày nhận hàng.",
            "Sản phẩm còn nguyên vẹn, chưa sử dụng, còn nguyên tem mác và bao bì.",
            "Sản phẩm bị lỗi do nhà sản xuất hoặc không đúng với mô tả trên website.",
            "Không áp dụng đổi trả cho sản phẩm đã sử dụng hoặc hết hạn sử dụng."
          ]
        },
        {
          title: "Quy trình đổi trả",
          content: [
            "Liên hệ hotline 1900 121 314 hoặc email để thông báo về việc đổi trả.",
            "Cung cấp thông tin đơn hàng và lý do đổi trả.",
            "Nhân viên sẽ xác nhận và hướng dẫn quy trình đổi trả.",
            "Gửi sản phẩm về địa chỉ được cung cấp (phí vận chuyển do khách hàng chịu trừ trường hợp lỗi từ phía chúng tôi).",
            "Sau khi kiểm tra, chúng tôi sẽ tiến hành đổi trả hoặc hoàn tiền trong vòng 3-5 ngày làm việc."
          ]
        },
        {
          title: "Chính sách bảo hành",
          content: [
            "Bảo hành chất lượng sản phẩm trong vòng 30 ngày kể từ ngày mua.",
            "Nếu sản phẩm có lỗi do nhà sản xuất, chúng tôi sẽ đổi mới hoặc hoàn tiền 100%.",
            "Bảo hành không áp dụng cho các trường hợp: sử dụng sai cách, tự ý sửa chữa, hết hạn sử dụng."
          ]
        }
      ]
    },
    "terms": {
      title: "Điều khoản sử dụng",
      heroSubtitle: "Các điều khoản và quy định khi sử dụng dịch vụ của DeliCoffee",
      sections: [
        {
          title: "Chấp nhận điều khoản",
          content: [
            "Khi truy cập và sử dụng website DeliCoffee, bạn đồng ý tuân thủ các điều khoản và quy định này.",
            "Chúng tôi có quyền thay đổi điều khoản bất cứ lúc nào mà không cần thông báo trước.",
            "Việc tiếp tục sử dụng website sau khi có thay đổi được xem như bạn đã chấp nhận các điều khoản mới."
          ]
        },
        {
          title: "Quyền sở hữu trí tuệ",
          content: [
            "Tất cả nội dung trên website (hình ảnh, văn bản, logo, thiết kế) đều thuộc quyền sở hữu của DeliCoffee.",
            "Không được sao chép, phân phối hoặc sử dụng nội dung mà không có sự cho phép bằng văn bản.",
            "Mọi hành vi vi phạm sẽ bị xử lý theo quy định của pháp luật."
          ]
        },
        {
          title: "Trách nhiệm người dùng",
          content: [
            "Cung cấp thông tin chính xác, đầy đủ khi đặt hàng.",
            "Bảo mật thông tin tài khoản và không chia sẻ với bên thứ ba.",
            "Sử dụng dịch vụ một cách hợp pháp, không sử dụng để thực hiện các hành vi vi phạm pháp luật.",
            "Chịu trách nhiệm về mọi hoạt động diễn ra dưới tài khoản của mình."
          ]
        },
        {
          title: "Giới hạn trách nhiệm",
          content: [
            "DeliCoffee không chịu trách nhiệm về các thiệt hại gián tiếp phát sinh từ việc sử dụng website.",
            "Chúng tôi không đảm bảo website sẽ hoạt động liên tục, không gián đoạn hoặc không có lỗi.",
            "Thông tin sản phẩm có thể thay đổi mà không báo trước."
          ]
        }
      ]
    },
    "privacy": {
      title: "Chính sách bảo mật",
      heroSubtitle: "Cam kết bảo vệ thông tin cá nhân của khách hàng",
      sections: [
        {
          title: "Thu thập thông tin",
          content: [
            "Chúng tôi thu thập thông tin khi bạn đăng ký tài khoản, đặt hàng, liên hệ hoặc tham gia khảo sát.",
            "Thông tin thu thập bao gồm: Họ tên, địa chỉ email, số điện thoại, địa chỉ giao hàng, thông tin thanh toán.",
            "Chúng tôi sử dụng cookies để cải thiện trải nghiệm người dùng và phân tích lưu lượng truy cập."
          ]
        },
        {
          title: "Sử dụng thông tin",
          content: [
            "Xử lý và giao hàng đơn hàng của bạn.",
            "Gửi thông tin về sản phẩm, khuyến mãi và cập nhật (nếu bạn đồng ý).",
            "Cải thiện dịch vụ và trải nghiệm khách hàng.",
            "Phòng chống gian lận và bảo vệ an ninh."
          ]
        },
        {
          title: "Bảo vệ thông tin",
          content: [
            "Chúng tôi sử dụng các biện pháp bảo mật tiên tiến để bảo vệ thông tin của bạn.",
            "Thông tin được mã hóa khi truyền tải qua internet.",
            "Chỉ nhân viên được ủy quyền mới có quyền truy cập thông tin khách hàng.",
            "Chúng tôi không bán, cho thuê hoặc chia sẻ thông tin với bên thứ ba (trừ trường hợp pháp luật yêu cầu)."
          ]
        },
        {
          title: "Quyền của khách hàng",
          content: [
            "Bạn có quyền yêu cầu truy cập, chỉnh sửa hoặc xóa thông tin cá nhân của mình.",
            "Bạn có quyền từ chối nhận email marketing bằng cách bấm 'Hủy đăng ký' trong email.",
            "Bạn có quyền khiếu nại nếu phát hiện thông tin của mình bị sử dụng sai mục đích."
          ]
        }
      ]
    },
    "momo-guide": {
      title: "Hướng dẫn thanh toán qua MoMo",
      heroSubtitle: "Hướng dẫn chi tiết cách thanh toán qua ví điện tử MoMo",
      sections: [
        {
          title: "Giới thiệu MoMo",
          content: [
            "MoMo là ví điện tử phổ biến và uy tín tại Việt Nam, được phát triển bởi Công ty Cổ phần Dịch vụ Di động Trực tuyến (M_Service).",
            "Thanh toán qua MoMo an toàn, nhanh chóng và tiện lợi với nhiều tính năng ưu việt.",
            "MoMo hỗ trợ thanh toán qua ứng dụng di động, quét mã QR hoặc liên kết tài khoản ngân hàng."
          ]
        },
        {
          title: "Các phương thức thanh toán MoMo",
          content: [
            "Ví MoMo: Thanh toán trực tiếp từ số dư trong ví MoMo của bạn.",
            "Liên kết thẻ ngân hàng: Liên kết thẻ ATM hoặc thẻ tín dụng với ví MoMo để thanh toán.",
            "Quét mã QR: Quét mã QR code để thanh toán nhanh chóng không cần nhập thông tin.",
            "Chuyển khoản nhanh: Chuyển khoản tức thì từ tài khoản ngân hàng qua MoMo."
          ]
        },
        {
          title: "Quy trình thanh toán",
          content: [
            "Bước 1: Chọn sản phẩm và thêm vào giỏ hàng, tiến hành thanh toán.",
            "Bước 2: Chọn phương thức thanh toán 'MoMo' hoặc 'Ví điện tử MoMo'.",
            "Bước 3: Mở ứng dụng MoMo trên điện thoại và quét mã QR được hiển thị trên màn hình.",
            "Bước 4: Xác nhận thông tin đơn hàng và nhập mật khẩu/OTP để xác thực giao dịch.",
            "Bước 5: Sau khi thanh toán thành công, bạn sẽ nhận được thông báo từ MoMo và email xác nhận đơn hàng từ chúng tôi."
          ]
        },
        {
          title: "Lưu ý quan trọng",
          content: [
            "Đảm bảo ví MoMo của bạn có đủ số dư hoặc đã liên kết thẻ ngân hàng có đủ tiền.",
            "Không chia sẻ mã OTP, mật khẩu MoMo hoặc thông tin xác thực với bất kỳ ai.",
            "Kiểm tra kỹ thông tin đơn hàng (số tiền, sản phẩm) trước khi xác nhận thanh toán.",
            "Nếu giao dịch thất bại, số tiền sẽ được hoàn về ví MoMo hoặc tài khoản ngân hàng trong vòng 1-3 ngày làm việc.",
            "Liên hệ hotline 1900 121 314 hoặc tổng đài MoMo 1900 545 426 nếu gặp vấn đề trong quá trình thanh toán."
          ]
        }
      ]
    }
  };

  const policy = policies[type] || policies["order-payment"];

  return (
    <div className="policy-page">
      <div className="policy-hero">
        <div className="policy-hero-content">
          <h1 className="policy-hero-title">{policy.title}</h1>
          <p className="policy-hero-subtitle">{policy.heroSubtitle}</p>
        </div>
      </div>

      <div className="policy-container">
        {policy.sections.map((section, index) => (
          <section key={index} className="policy-section">
            <h2 className="policy-section-title">{section.title}</h2>
            <ul className="policy-content-list">
              {section.content.map((item, itemIndex) => (
                <li key={itemIndex} className="policy-content-item">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="policy-contact">
          <div className="policy-contact-box">
            <h3 className="policy-contact-title">Cần hỗ trợ thêm?</h3>
            <p className="policy-contact-text">
              Nếu bạn có bất kỳ câu hỏi nào về chính sách này, vui lòng liên hệ với chúng tôi:
            </p>
            <div className="policy-contact-info">
              <a href="tel:1900121314" className="policy-contact-link">
                📞 Hotline: 1900 121 314
              </a>
              <a href="mailto:deliciouscf@gmail.com" className="policy-contact-link">
                📧 Email: deliciouscf@gmail.com
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

