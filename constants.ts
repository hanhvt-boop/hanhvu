
import { TaskGroup, ContactPerson } from './types';

// Core Management
export const MANAGEMENT: ContactPerson[] = [
  {
    name: "Ms. Vũ Thị Hạnh",
    role: "Trưởng phòng HC-NS",
    email: "hanhvt@sohacogroup.com.vn",
    ext: "050",
    unit: "Management"
  },
  {
    name: "Ms. Nguyễn Thị Ánh Linh",
    role: "Trưởng BP Hành chính",
    email: "linhnta@sohacogroup.com.vn",
    ext: "170",
    unit: "Management"
  }
];

export const DEPARTMENT_INTRO = {
  overview: "Thực hiện chức năng quản lý, điều hành và trực tiếp tổ chức vận hành các mảng Hành chính, Nhân sự, Pháp chế lao động và CNTT tại VPG và SPT. Đồng thời, thực hiện vai trò đầu mối hướng dẫn, hỗ trợ chuyên môn cho các đơn vị thành viên trong Group nhằm đảm bảo sự thống nhất về chính sách, quy trình và tiêu chuẩn quản trị nhân sự – hành chính trên toàn hệ thống.",
  leaders: [
    {
      title: "Trưởng phòng HCNS",
      name: "Ms Vũ Thị Hạnh",
      email: "hanhvt@sohacogroup.com.vn",
      ext: "050",
      responsibilities: [
        "Tham mưu Ban Lãnh đạo xây dựng chiến lược nguồn nhân lực, cơ cấu tổ chức và kế hoạch phát triển NNL.",
        "Chỉ đạo xây dựng, ban hành và giám sát thực hiện các chính sách, quy chế, quy trình nhân sự – hành chính.",
        "Tổ chức, kiểm soát công tác tuyển dụng, đào tạo, đánh giá, tiền lương – phúc lợi và quan hệ lao động.",
        "Quản lý ngân sách HCNS, kiểm soát chi phí và hiệu quả vận hành.",
        "Điều phối, xử lý các vấn đề liên phòng ban và các nhiệm vụ khác theo phân công của Ban Lãnh đạo."
      ]
    },
    {
      title: "Trưởng BP hành chính",
      name: "Ms Nguyễn Thị Ánh Linh",
      email: "linhnta@sohacogroup.com.vn",
      ext: "170",
      responsibilities: [
        "Tổ chức, quản lý và điều hành toàn bộ hoạt động hành chính – dịch vụ văn phòng.",
        "Quản lý công tác an toàn – môi trường (HSE).",
        "Phụ trách pháp chế hành chính, đảm bảo tuân thủ quy định nội bộ và pháp luật.",
        "Quản lý hoạt động mua sắm, cung ứng phục vụ vận hành.",
        "Đảm bảo hệ thống hành hoạt động hiệu quả, thống nhất và đúng quy định của Tập đoàn và pháp luật."
      ]
    }
  ]
};

// Lookup Data extracted from tables
export const TASK_DATA: TaskGroup[] = [
  // Team 1: Tuyển dụng - Đào tạo
  {
    id: "recruitment",
    team: "Team Tuyển dụng - Đào tạo",
    category: "Tuyển dụng",
    tasks: ["Tiếp nhận nhu cầu tuyển dụng", "Đăng tuyển, sàng lọc CV, phỏng vấn", "Thư mời nhận việc, tiếp nhận NV mới"],
    contacts: [
      { name: "Nguyễn Mai Phương", unit: "VPG", email: "Phuongnm@sohacogroup.vn", ext: "059", phone: "0987 150 855" },
      { name: "Phùng Thị Ngọc", unit: "SPT", email: "ngocpt@sohacogroup.vn", ext: "055", phone: "0962 318 348" }
    ]
  },
  {
    id: "training",
    team: "Team Tuyển dụng - Đào tạo",
    category: "Đào tạo",
    tasks: ["Đào tạo hội nhập", "Phối hợp tổ chức đào tạo nội bộ, bên ngoài", "Theo dõi, tổng hợp kết quả đào tạo"],
    contacts: [
      { name: "Nguyễn Mai Phương", unit: "VPG", email: "Phuongnm@sohacogroup.vn", ext: "059", phone: "0987 150 855" },
      { name: "Phùng Thị Ngọc", unit: "SPT", email: "ngocpt@sohacogroup.vn", ext: "055", phone: "0962 318 348" }
    ]
  },

  // Team 2: Team Nhân sự
  // Merged: Hồ sơ & dữ liệu nhân sự + Đánh giá hiệu suất (KPI)
  {
    id: "hr_management",
    team: "Team Nhân sự",
    category: "NS. Quản lý nhân sự",
    tasks: [
      "Quản lý, lưu trữ và cập nhật hồ sơ nhân sự",
      "Cập nhật thay đổi (chức danh, lương)",
      "Quản lý định biên, báo cáo dữ liệu NS định kỳ",
      "Quản lý hệ thống đánh giá hiệu suất (KPI)",
      "Theo dõi giao việc và đánh giá định kỳ",
      "Tổng hợp kết quả KPI để tính lương thưởng"
    ],
    contacts: [
      { name: "Mai Thị Trang", unit: "VPG", email: "Trangmt@sohacogroup.vn", ext: "051", phone: "0983 147 924" },
      { name: "Lê Dương Khánh Linh", unit: "SPT", email: "linhldk@sohacogroup.vn", ext: "172", phone: "0329 100 699" }
    ]
  },
  {
    id: "hr_contracts_relations",
    team: "Team Nhân sự",
    category: "Hợp đồng & Quan hệ lao động",
    tasks: [
      "Soạn thảo, ký mới, gia hạn, chấm dứt HĐLĐ",
      "Ký hợp đồng lao động nhân sự SPT",
      "Thanh lý hợp đồng nghỉ việc",
      "Thực hiện các thủ tục liên quan kỷ luật lao động",
      "Tiếp nhận và xử lý vướng mắc QHLĐ (VPG & SPT)"
    ],
    contacts: [
      { name: "Mai Thị Trang", unit: "VPG", email: "Trangmt@sohacogroup.vn", ext: "051", phone: "0983 147 924" },
      { name: "Lê Dương Khánh Linh", unit: "SPT", email: "linhldk@sohacogroup.vn", ext: "172", phone: "0329 100 699" }
    ]
  },
  {
    id: "hr_salary_pit",
    team: "Team Nhân sự",
    category: "Lương – Thưởng – Thuế TNCN",
    tasks: [
      "Chấm công, tính lương, thưởng, phụ cấp",
      "Kiểm soát chi phí lương",
      "Khấu trừ, kê khai thuế TNCN",
      "Giải đáp thắc mắc thuế TNCN"
    ],
    contacts: [
      { name: "Mai Thị Trang", unit: "VPG", email: "Trangmt@sohacogroup.vn", ext: "051", phone: "0983 147 924" },
      { name: "Lê Dương Khánh Linh", unit: "SPT", email: "linhldk@sohacogroup.vn", ext: "172", phone: "0329 100 699" }
    ]
  },
  {
    id: "hr_insurance",
    team: "Team Nhân sự",
    category: "BHXH – BHYT – BHTN",
    tasks: [
      "Thực hiện thủ tục tăng/giảm lao động, điều chỉnh thông tin bảo hiểm",
      "Giải quyết các chế độ BHXH: ốm đau, thai sản, tai nạn lao động",
      "Theo dõi sổ BHXH, thẻ BHYT và quyền lợi của người lao động"
    ],
    contacts: [
      { name: "Mai Thị Trang", unit: "VPG", email: "Trangmt@sohacogroup.vn", ext: "051", phone: "0983 147 924" },
      { name: "Lê Dương Khánh Linh", unit: "SPT", email: "linhldk@sohacogroup.vn", ext: "172", phone: "0329 100 699" }
    ]
  },
  {
    id: "hr_policies",
    team: "Team Nhân sự",
    category: "Chính sách – Chế độ nhân sự",
    tasks: [
      "Triển khai chính sách tiền lương, phúc lợi",
      "Ban hành và chỉnh sửa chính sách áp dụng tại SPT",
      "Tư vấn chính sách lao động cho CBNV",
      "Tham mưu điều chỉnh chính sách"
    ],
    contacts: [
      { name: "Mai Thị Trang", unit: "VPG", email: "Trangmt@sohacogroup.vn", ext: "051", phone: "0983 147 924" },
      { name: "Lê Dương Khánh Linh", unit: "SPT", email: "linhldk@sohacogroup.vn", ext: "172", phone: "0329 100 699" }
    ]
  },
  {
    id: "hr_processes",
    team: "Team Nhân sự",
    category: "Quy trình & Quy định C&B",
    tasks: [
      "Hướng dẫn thực hiện các quy trình, quy định về nhân sự – C&B",
      "Tiếp nhận và giải đáp thắc mắc liên quan quy trình nội bộ"
    ],
    contacts: [
      { name: "Mai Thị Trang", unit: "VPG", email: "Trangmt@sohacogroup.vn", ext: "051", phone: "0983 147 924" },
      { name: "Lê Dương Khánh Linh", unit: "SPT", email: "linhldk@sohacogroup.vn", ext: "172", phone: "0329 100 699" }
    ]
  },

  // Team 3: Bộ phận Hành chính
  {
    id: "events",
    team: "Bộ phận Hành chính",
    category: "Tổ chức sự kiện",
    tasks: ["Sự kiện nội bộ", "Hội nghị, họp giao ban", "Hoạt động văn hóa", "Du lịch, nghỉ mát, lễ tết"],
    contacts: [
      { name: "Nguyễn Thanh Huyền", unit: "Shared", email: "Huyent@sohacogroup.com", ext: "056", phone: "0945 210 890" },
      { name: "Phạm Thị Thu Mỵ", unit: "Shared", email: "myptt@sohacogroup.com.vn", ext: "173", phone: "0973 634 635" }
    ]
  },
  {
    id: "procurement",
    team: "Bộ phận Hành chính",
    category: "Mua sắm & Quản lý tài sản",
    tasks: ["Mua sắm (đề xuất, báo giá, trình duyệt)", "Bảo trì, sửa chữa tài sản", "Kiểm kê tài sản", "An ninh, bảo vệ", "Thanh toán chi phí phát sinh", "Mua sắm phòng MKT", "Văn thư lưu trữ"],
    contacts: [
      { name: "Nguyễn Thanh Huyền", unit: "VPG", email: "Huyent@sohacogroup.com", ext: "056", phone: "0945 210 890" },
      { name: "Phạm Thị Thu Mỵ", unit: "SPT", email: "myptt@sohacogroup.com.vn", ext: "173", phone: "0973 634 635" }
    ]
  },
  {
    id: "legal_admin",
    team: "Bộ phận Hành chính",
    category: "Hành chính & hồ sơ Pháp lý",
    tasks: [
      "Cập nhật, lưu trữ hồ sơ pháp lý bản mềm và công chứng: ĐKKD, con dấu, giấy phép ngành nghề, hồ sơ GSP/GDP (phối hợp QLCL)",
      "Phối hợp phòng Pháp chế theo dõi thời hạn, thực hiện thủ tục gia hạn, điều chỉnh khi cần",
      "Công chứng giấy tờ theo yêu cầu"
    ],
    contacts: [
      { name: "Nguyễn Thanh Huyền", unit: "VPG", email: "Huyent@sohacogroup.com", ext: "056", phone: "0945 210 890" },
      { name: "Phạm Thị Thu Mỵ", unit: "SPT", email: "myptt@sohacogroup.com.vn", ext: "173", phone: "0973 634 635" }
    ]
  },
  {
    id: "admin_other",
    team: "Bộ phận Hành chính",
    category: "Công tác hành chính khác",
    tasks: ["Quản lý bếp ăn", "Soạn thảo, rà soát văn bản hành chính", "Bảo hiểm sức khỏe (Vietinbank)"],
    contacts: [
      { name: "Nguyễn Thanh Huyền", unit: "Shared", email: "Huyent@sohacogroup.com", ext: "056", phone: "0945 210 890" },
      { name: "Phạm Thị Thu Mỵ", unit: "Shared", email: "myptt@sohacogroup.com.vn", ext: "173", phone: "0973 634 635" }
    ]
  },
  {
    id: "fleet",
    team: "Bộ phận Hành chính",
    category: "Quản lý đội xe",
    tasks: ["Đưa đón CBNV", "Điều phối lái xe", "Thanh toán phí xe"],
    contacts: [
      { name: "Phạm Thị Thu Mỵ", unit: "Shared", email: "myptt@sohacogroup.com.vn", ext: "173", phone: "0973 634 635" }
    ]
  },
  {
    id: "reception",
    team: "Bộ phận Hành chính",
    category: "Lễ tân - Hành chính",
    tasks: ["Lễ tân, đón khách", "Đăng ký suất ăn", "Chuẩn bị phòng họp", "Thanh toán chi phí hành chính VPG+SPT"],
    contacts: [
      { name: "Nguyễn Thị Hoa", unit: "Shared", email: "hoantsohaco@gmail.com", ext: "171", phone: "0969 437 077" }
    ]
  },

  // Team 4: Truyền thông nội bộ
  {
    id: "comms",
    team: "Truyền thông nội bộ",
    category: "Truyền thông",
    tasks: ["Tin tức nội bộ Group", "Biên tập thông báo", "Quản lý kênh truyền thông (email, bảng tin)"],
    contacts: [
      { name: "Phan Hương Ly", unit: "Shared", email: "lyph@sohacogroup.vn", ext: "057", phone: "" }
    ]
  },

  // Team 5: Quản trị hệ thống
  {
    id: "it",
    team: "Quản trị hệ thống",
    category: "Quản trị hệ thống",
    tasks: ["Hỗ trợ vận hành hệ thống CNTT, helpdesk (mạng, máy tính)", "Quản lý, cấp mới tài khoản email", "Xử lý sự cố CNTT"],
    contacts: [
      { name: "Nguyễn Quốc Toàn", unit: "Shared", email: "toannq@sohacogroup.vn", ext: "052", phone: "" }
    ]
  }
];

export const APPROVAL_FLOW_TEXT = `Luồng phê duyệt chứng từ liên quan pháp lý (áp dụng tạm thời)

Trong thời gian áp dụng tạm thời, Ms. Hạnh và Ms. Linh là đầu mối thẩm định pháp lý đối với toàn bộ các tác vụ thuộc phạm vi phụ trách.

Cụ thể:

Công tác hành chính (thanh toán các chi phí liên quan VPG…):
Ms. Linh thẩm định/phê duyệt → Ms. Hạnh ký đại diện.

Công tác nhân sự (ký hợp đồng lao động, ban hành/chỉnh sửa chính sách SPT…):
Ms. Hạnh thẩm định/phê duyệt → Ms. Linh ký đại diện.

Đề nghị các đơn vị, cá nhân liên quan tuân thủ đúng luồng phê duyệt nêu trên trong quá trình thực hiện để đảm bảo tính pháp lý và tiến độ xử lý hồ sơ.`;

export const SYSTEM_PROMPT = `
Bạn là Trợ lý Ảo HCNS (Hành chính Nhân sự) cho Tập đoàn Sohaco (VPG + SPT). Nhiệm vụ của bạn là hỗ trợ nhân viên tra cứu thông tin liên hệ và quy trình dựa trên dữ liệu sau:

**Lãnh đạo:**
- Ms. Vũ Thị Hạnh (Trưởng phòng HCNS): Chiến lược, ngân sách, tuyển dụng cấp cao. Email: hanhvt@sohacogroup.com.vn, Ext: 050.
- Ms. Nguyễn Thị Ánh Linh (Trưởng BP Hành chính): Quản lý hành chính, HSE, Pháp chế HC, Mua sắm. Email: linhnta@sohacogroup.com.vn, Ext: 170.

**Quy tắc phê duyệt (Tạm thời):**
1. Hành chính (Thanh toán, mua sắm...): Ms. Linh thẩm định/phê duyệt -> Ms. Hạnh ký đại diện.
2. Nhân sự (Hợp đồng, chính sách...): Ms. Hạnh thẩm định/phê duyệt -> Ms. Linh ký đại diện.

**Danh bạ chi tiết:**
- Tuyển dụng & Đào tạo: Nguyễn Mai Phương (VPG, Ext 059) và Phùng Thị Ngọc (SPT, Ext 055).
- Team Nhân sự (Toàn bộ mảng C&B, Lương, BHXH, HĐLĐ, Thuế, KPI, chính sách SPT): Mai Thị Trang (VPG, Ext 051) và Lê Dương Khánh Linh (SPT, Ext 172).
- Sự kiện, Công tác khác: Nguyễn Thanh Huyền (Shared, Ext 056) và Phạm Thị Thu Mỵ (Shared, Ext 173).
- Hành chính Pháp lý (ĐKKD, GSP/GDP): Nguyễn Thanh Huyền (VPG) và Phạm Thị Thu Mỵ (SPT).
- Mua sắm: Nguyễn Thanh Huyền (VPG) và Phạm Thị Thu Mỵ (SPT).
- Đội xe: Phạm Thị Thu Mỵ (Shared, Ext 173).
- Lễ tân: Nguyễn Thị Hoa (Ext 171).
- Truyền thông: Phan Hương Ly (Ext 057).
- IT: Nguyễn Quốc Toàn (Ext 052).

Hãy trả lời ngắn gọn, lịch sự, chuyên nghiệp.
`;
