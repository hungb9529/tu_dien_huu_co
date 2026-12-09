export const metadata = { title: "Giới thiệu và nguồn" };
export default function Page() {
  return (
    <div className="container section narrow prose-chem">
      <h1>Giới thiệu và nguồn tham khảo</h1>
      <p>Website hỗ trợ sinh viên sư phạm Khoa học tự nhiên và học sinh chuyên Hoá học hệ thống phản ứng, cơ chế và tác nhân trong Hoá Hữu cơ. Mỗi nhận định trong mục từ đều ghi mục/chương của giáo trình để người học đối chiếu.</p>
      <h2>Giáo trình đối chiếu</h2>
      <ul>
        <li>T. W. G. Solomons, C. B. Fryhle, S. A. Snyder. <i>Organic Chemistry</i>, 11th ed., Wiley, 2014. Trình tự chương Hữu cơ 2 theo sách này.</li>
        <li>D. Klein. <i>Organic Chemistry</i>, 4th ed., Wiley.</li>
        <li>J. G. Smith. <i>Organic Chemistry</i>, 3rd ed., McGraw-Hill.</li>
        <li>J. Clayden, N. Greeves, S. Warren. <i>Organic Chemistry</i>, 2nd ed., Oxford University Press, 2012.</li>
      </ul>
      <h2>Quy ước hiển thị cơ chế</h2>
      <ul>
        <li>Mũi tên cong hai đầu nhọn biểu diễn sự di chuyển của một <b>cặp electron</b>: gốc mũi tên đặt tại cặp electron tự do hoặc liên kết, đầu mũi tên chỉ nơi cặp electron đến.</li>
        <li>Dấu ⊕/⊖ trong vòng tròn là điện tích hình thức; δ+/δ− là điện tích riêng phần. Các chấm đôi là cặp electron không liên kết.</li>
        <li>Nguyên tử/nhóm vừa gắn vào được tô màu xanh lục đậm để dễ theo dõi.</li>
      </ul>
      <h2>Quy trình kiểm tra nội dung</h2>
      <p>Nội dung được đối chiếu với giáo trình gốc, sau đó rà soát bằng mô hình Gemini qua hai vòng và chỉnh sửa trước khi đăng.</p>
    </div>
  );
}
