// Daily English 3.2 — Rounded Glass | Scriptable | America/Chicago
// Set widget parameter: left or right. Keep your existing script name.
const SOURCE = "https://raw.githubusercontent.com/nvthienan25/daily-english/refs/heads/main/vocabulary.json";
const TZ = "America/Chicago", START = "2026-12-03", EFFECTIVE = "2026-12-24";
const DAY = 86400000;
const fm = FileManager.local(), dir = fm.documentsDirectory();
const cachePath = fm.joinPath(dir,"de31-cache.json"), historyPath = fm.joinPath(dir,"de31-history.json");
const seed = [["Reliable","Đáng tin cậy","She is a reliable employee.","Cô ấy là nhân viên đáng tin cậy.","/rɪˈlaɪəbəl/","She is a reliable employee.","Cô ấy là nhân viên đáng tin cậy."],["Improve","Cải thiện","I want to improve my English.","Tôi muốn cải thiện tiếng Anh.","/ɪmˈpruːv/","I want to improve my English.","Tôi muốn cải thiện tiếng Anh."],["Confident","Tự tin","I feel confident at work.","Tôi cảm thấy tự tin khi làm việc.","/ˈkɑnfədənt/","I feel confident at work.","Tôi cảm thấy tự tin khi làm việc."],["Manage","Quản lý","I manage a small team.","Tôi quản lý một nhóm nhỏ.","/ˈmænɪdʒ/","I manage a small team.","Tôi quản lý một nhóm nhỏ."],["Achieve","Đạt được","I can achieve my goals.","Tôi có thể đạt mục tiêu.","/əˈtʃiːv/","I can achieve my goals.","Tôi có thể đạt mục tiêu."],["Give it a shot","Thử xem","Let's give it a shot.","Hãy thử xem.","/ɡɪv ɪt ə ʃɑt/","Let's give it a shot.","Hãy thử xem."],["Efficient","Hiệu quả","This machine is efficient.","Máy này hoạt động hiệu quả.","/ɪˈfɪʃənt/","This machine is efficient.","Máy này hoạt động hiệu quả."],["Require","Yêu cầu","This job requires experience.","Công việc này yêu cầu kinh nghiệm.","/rɪˈkwaɪr/","This job requires experience.","Công việc này yêu cầu kinh nghiệm."],["Figure out","Tìm ra","I can figure it out.","Tôi có thể tìm ra cách.","/ˈfɪɡjər aʊt/","I can figure it out.","Tôi có thể tìm ra cách."],["Support","Hỗ trợ","We support each other.","Chúng tôi hỗ trợ nhau.","/səˈpɔrt/","We support each other.","Chúng tôi hỗ trợ nhau."],["Maintain","Duy trì","We maintain high quality.","Chúng tôi duy trì chất lượng cao.","/meɪnˈteɪn/","We maintain high quality.","Chúng tôi duy trì chất lượng cao."],["Keep up","Theo kịp","I can keep up with the class.","Tôi có thể theo kịp lớp.","/kiːp ʌp/","I can keep up with the class.","Tôi có thể theo kịp lớp."],["Accurate","Chính xác","The measurement is accurate.","Phép đo rất chính xác.","/ˈækjərət/","The measurement is accurate.","Phép đo rất chính xác."],["Responsible","Có trách nhiệm","He is responsible for safety.","Anh ấy chịu trách nhiệm về an toàn.","/rɪˈspɑnsəbəl/","He is responsible for safety.","Anh ấy chịu trách nhiệm về an toàn."],["Deadline","Hạn chót","We must meet the deadline.","Chúng ta phải hoàn thành đúng hạn.","/ˈdedlaɪn/","We must meet the deadline.","Chúng ta phải hoàn thành đúng hạn."],["Handle","Xử lý","I can handle this problem.","Tôi có thể xử lý vấn đề này.","/ˈhændəl/","I can handle this problem.","Tôi có thể xử lý vấn đề này."],["Pay off","Đem lại kết quả","Hard work pays off.","Làm việc chăm chỉ sẽ có kết quả.","/peɪ ɔf/","Hard work pays off.","Làm việc chăm chỉ sẽ có kết quả."],["Adapt","Thích nghi","I adapt to new situations.","Tôi thích nghi với tình huống mới.","/əˈdæpt/","I adapt to new situations.","Tôi thích nghi với tình huống mới."],["Consistent","Nhất quán","Be consistent in your work.","Hãy nhất quán trong công việc.","/kənˈsɪstənt/","Be consistent in your work.","Hãy nhất quán trong công việc."],["Prioritize","Ưu tiên","We prioritize safety.","Chúng tôi ưu tiên an toàn.","/praɪˈɔrətaɪz/","We prioritize safety.","Chúng tôi ưu tiên an toàn."],["Overcome","Vượt qua","I can overcome challenges.","Tôi có thể vượt qua thử thách.","/ˌoʊvərˈkʌm/","I can overcome challenges.","Tôi có thể vượt qua thử thách."],["Inspect","Kiểm tra","Inspect the finished product.","Hãy kiểm tra thành phẩm.","/ɪnˈspekt/","Inspect the finished product.","Hãy kiểm tra thành phẩm."],["On track","Đúng tiến độ","We are on track.","Chúng ta đang đúng tiến độ.","/ɑn træk/","We are on track.","Chúng ta đang đúng tiến độ."],["Collaborate","Hợp tác","We collaborate as a team.","Chúng tôi hợp tác theo nhóm.","/kəˈlæbəreɪt/","We collaborate as a team.","Chúng tôi hợp tác theo nhóm."],["Available","Có sẵn; rảnh","Are you available today?","Hôm nay bạn có rảnh không?","/əˈveɪləbəl/","Are you available today?","Hôm nay bạn có rảnh không?"],["Prepare","Chuẩn bị","I prepare for class.","Tôi chuẩn bị cho buổi học.","/prɪˈper/","I prepare for class.","Tôi chuẩn bị cho buổi học."],["Attend","Tham dự","I attend class daily.","Tôi đi học mỗi ngày.","/əˈtend/","I attend class daily.","Tôi đi học mỗi ngày."],["Explain","Giải thích","Please explain this.","Vui lòng giải thích điều này.","/ɪkˈspleɪn/","Please explain this.","Vui lòng giải thích điều này."],["Look forward to","Mong chờ","I look forward to it.","Tôi mong chờ điều đó.","/lʊk ˈfɔrwərd tu/","I look forward to it.","Tôi mong chờ điều đó."],["Avoid","Tránh","Avoid this mistake.","Hãy tránh lỗi này.","/əˈvɔɪd/","Avoid this mistake.","Hãy tránh lỗi này."],["Notice","Nhận thấy","I noticed a problem.","Tôi nhận thấy một vấn đề.","/ˈnoʊtɪs/","I noticed a problem.","Tôi nhận thấy một vấn đề."],["Suggest","Đề xuất","What do you suggest?","Bạn đề xuất điều gì?","/səˈdʒest/","What do you suggest?","Bạn đề xuất điều gì?"],["Complete","Hoàn thành","Complete the task.","Hãy hoàn thành nhiệm vụ.","/kəmˈpliːt/","Complete the task.","Hãy hoàn thành nhiệm vụ."],["Run out of","Hết; cạn kiệt","We ran out of time.","Chúng ta hết thời gian.","/rʌn aʊt əv/","We ran out of time.","Chúng ta hết thời gian."],["Improve on","Làm tốt hơn","Improve on your work.","Hãy cải thiện công việc của bạn.","/ɪmˈpruːv ɑn/","Improve on your work.","Hãy cải thiện công việc của bạn."],["Discuss","Thảo luận","Let's discuss it.","Hãy thảo luận về việc đó.","/dɪˈskʌs/","Let's discuss it.","Hãy thảo luận về việc đó."],["Arrange","Sắp xếp","I'll arrange a meeting.","Tôi sẽ sắp xếp cuộc họp.","/əˈreɪndʒ/","I'll arrange a meeting.","Tôi sẽ sắp xếp cuộc họp."],["Confirm","Xác nhận","Please confirm the date.","Vui lòng xác nhận ngày.","/kənˈfɜrm/","Please confirm the date.","Vui lòng xác nhận ngày."],["Depend on","Phụ thuộc vào","It depends on you.","Điều đó phụ thuộc vào bạn.","/dɪˈpend ɑn/","It depends on you.","Điều đó phụ thuộc vào bạn."],["Measure","Đo lường","Measure the part.","Hãy đo chi tiết.","/ˈmeʒər/","Measure the part.","Hãy đo chi tiết."],["Adjust","Điều chỉnh","Adjust the settings.","Hãy điều chỉnh cài đặt.","/əˈdʒʌst/","Adjust the settings.","Hãy điều chỉnh cài đặt."],["Prevent","Ngăn ngừa","Prevent accidents.","Hãy ngăn ngừa tai nạn.","/prɪˈvent/","Prevent accidents.","Hãy ngăn ngừa tai nạn."],["Take your time","Cứ từ từ","Take your time.","Bạn cứ từ từ.","/teɪk jər taɪm/","Take your time.","Bạn cứ từ từ."],["Equipment","Thiết bị","Check the equipment.","Hãy kiểm tra thiết bị.","/ɪˈkwɪpmənt/","Check the equipment.","Hãy kiểm tra thiết bị."],["Follow up","Theo dõi tiếp","I'll follow up tomorrow.","Ngày mai tôi sẽ theo dõi tiếp.","/ˈfɑloʊ ʌp/","I'll follow up tomorrow.","Ngày mai tôi sẽ theo dõi tiếp."],["Identify","Xác định","Identify the issue.","Hãy xác định vấn đề.","/aɪˈdentəfaɪ/","Identify the issue.","Hãy xác định vấn đề."],["Resolve","Giải quyết","We resolved the issue.","Chúng tôi đã giải quyết vấn đề.","/rɪˈzɑlv/","We resolved the issue.","Chúng tôi đã giải quyết vấn đề."],["Under pressure","Chịu áp lực","I work under pressure.","Tôi làm việc dưới áp lực.","/ˈʌndər ˈpreʃər/","I work under pressure.","Tôi làm việc dưới áp lực."],["Procedure","Quy trình","Follow the procedure.","Hãy tuân theo quy trình.","/prəˈsiːdʒər/","Follow the procedure.","Hãy tuân theo quy trình."],["Verify","Xác minh","Verify the results.","Hãy xác minh kết quả.","/ˈverəfaɪ/","Verify the results.","Hãy xác minh kết quả."],["Take initiative","Chủ động","Take initiative at work.","Hãy chủ động trong công việc.","/teɪk ɪˈnɪʃətɪv/","Take initiative at work.","Hãy chủ động trong công việc."],["Allocate","Phân bổ","Allocate enough time.","Hãy phân bổ đủ thời gian.","/ˈæləkeɪt/","Allocate enough time.","Hãy phân bổ đủ thời gian."],["Evaluate","Đánh giá","Evaluate the results.","Hãy đánh giá kết quả.","/ɪˈvæljueɪt/","Evaluate the results.","Hãy đánh giá kết quả."],["In the long run","Về lâu dài","It helps in the long run.","Điều đó có ích về lâu dài.","/ɪn ðə lɔŋ rʌn/","It helps in the long run.","Điều đó có ích về lâu dài."],["Implement","Triển khai","Implement the plan.","Hãy triển khai kế hoạch.","/ˈɪmpləment/","Implement the plan.","Hãy triển khai kế hoạch."],["Troubleshoot","Tìm và xử lý lỗi","Troubleshoot the machine.","Hãy tìm và xử lý lỗi máy.","/ˈtrʌbəlʃuːt/","Troubleshoot the machine.","Hãy tìm và xử lý lỗi máy."],["Streamline","Tinh giản","Streamline the process.","Hãy tinh giản quy trình.","/ˈstriːmlaɪn/","Streamline the process.","Hãy tinh giản quy trình."],["Mitigate","Giảm thiểu","Mitigate the risks.","Hãy giảm thiểu rủi ro.","/ˈmɪtəɡeɪt/","Mitigate the risks.","Hãy giảm thiểu rủi ro."],["Go the extra mile","Nỗ lực hơn mức yêu cầu","She goes the extra mile.","Cô ấy luôn nỗ lực hơn mức yêu cầu.","/ɡoʊ ði ˈekstrə maɪl/","She goes the extra mile.","Cô ấy luôn nỗ lực hơn mức yêu cầu."],["Proficient","Thành thạo","He is proficient in CNC.","Anh ấy thành thạo CNC.","/prəˈfɪʃənt/","He is proficient in CNC.","Anh ấy thành thạo CNC."],["Access","Truy cập; tiếp cận","I can access the file.","Tôi có thể truy cập tệp.","/ˈækses/","I can access the file.","Tôi có thể truy cập tệp."],["App","Ứng dụng","This app helps me learn.","Ứng dụng này giúp tôi học.","/æp/","This app helps me learn.","Ứng dụng này giúp tôi học."],["Develop","Phát triển","We develop new skills.","Chúng tôi phát triển kỹ năng mới.","/dɪˈveləp/","We develop new skills.","Chúng tôi phát triển kỹ năng mới."],["Device","Thiết bị","This device is useful.","Thiết bị này rất hữu ích.","/dɪˈvaɪs/","This device is useful.","Thiết bị này rất hữu ích."],["Discover","Khám phá; phát hiện","They discovered a problem.","Họ phát hiện một vấn đề.","/dɪˈskʌvər/","They discovered a problem.","Họ phát hiện một vấn đề."],["Industry","Ngành công nghiệp","I work in the food industry.","Tôi làm trong ngành thực phẩm.","/ˈɪndəstri/","I work in the food industry.","Tôi làm trong ngành thực phẩm."],["Product","Sản phẩm","Check the product carefully.","Hãy kiểm tra sản phẩm cẩn thận.","/ˈprɑdʌkt/","Check the product carefully.","Hãy kiểm tra sản phẩm cẩn thận."],["Scientific","Thuộc khoa học","We read scientific reports.","Chúng tôi đọc báo cáo khoa học.","/ˌsaɪənˈtɪfɪk/","We read scientific reports.","Chúng tôi đọc báo cáo khoa học."],["Install","Cài đặt; lắp đặt","Please install the app.","Vui lòng cài đặt ứng dụng.","/ɪnˈstɔl/","Please install the app.","Vui lòng cài đặt ứng dụng."],["Diagram","Sơ đồ","Look at the diagram.","Hãy nhìn vào sơ đồ.","/ˈdaɪəɡræm/","Look at the diagram.","Hãy nhìn vào sơ đồ."],["User","Người dùng","Each user has an account.","Mỗi người dùng có một tài khoản.","/ˈjuːzər/","Each user has an account.","Mỗi người dùng có một tài khoản."],["Allow","Cho phép","They allow us to practice.","Họ cho phép chúng tôi luyện tập.","/əˈlaʊ/","They allow us to practice.","Họ cho phép chúng tôi luyện tập."],["Technology","Công nghệ","Technology changes our lives.","Công nghệ thay đổi cuộc sống.","/tekˈnɑlədʒi/","Technology changes our lives.","Công nghệ thay đổi cuộc sống."],["Create","Tạo ra","I want to create a design.","Tôi muốn tạo một bản thiết kế.","/kriˈeɪt/","I want to create a design.","Tôi muốn tạo một bản thiết kế."],["Invent","Phát minh","Who invented this device?","Ai đã phát minh thiết bị này?","/ɪnˈvent/","Who invented this device?","Ai đã phát minh thiết bị này?"],["Design","Thiết kế; bản thiết kế","She designs new clothes.","Cô ấy thiết kế quần áo mới.","/dɪˈzaɪn/","She designs new clothes.","Cô ấy thiết kế quần áo mới."],["Make a difference","Tạo ra sự khác biệt","Small steps make a difference.","Những bước nhỏ tạo ra sự khác biệt.","/meɪk ə ˈdɪfərəns/","Small steps make a difference.","Những bước nhỏ tạo ra sự khác biệt."],["Admire","Ngưỡng mộ","I admire her creativity.","Tôi ngưỡng mộ sự sáng tạo của cô ấy.","/ədˈmaɪr/","I admire her creativity.","Tôi ngưỡng mộ sự sáng tạo của cô ấy."],["Convert","Chuyển đổi","We convert old shirts into bags.","Chúng tôi biến áo cũ thành túi.","/kənˈvɝt/","We convert old shirts into bags.","Chúng tôi biến áo cũ thành túi."],["Individual","Cá nhân; riêng biệt","Each individual is different.","Mỗi cá nhân đều khác nhau.","/ˌɪndəˈvɪdʒuəl/","Each individual is different.","Mỗi cá nhân đều khác nhau."],["Local","Thuộc địa phương","I shop at local stores.","Tôi mua sắm ở cửa hàng địa phương.","/ˈloʊkəl/","I shop at local stores.","Tôi mua sắm ở cửa hàng địa phương."],["Modest","Giản dị; kín đáo","She prefers modest clothes.","Cô ấy thích trang phục kín đáo.","/ˈmɑdəst/","She prefers modest clothes.","Cô ấy thích trang phục kín đáo."],["Smart","Thông minh; chỉn chu","He looks smart in a suit.","Anh ấy trông chỉn chu trong bộ vest.","/smɑrt/","He looks smart in a suit.","Anh ấy trông chỉn chu trong bộ vest."],["Style","Phong cách","I like her style.","Tôi thích phong cách của cô ấy.","/staɪl/","I like her style.","Tôi thích phong cách của cô ấy."],["Useless","Vô dụng; không hữu ích","This broken tool is useless.","Dụng cụ hỏng này không còn hữu ích.","/ˈjuːsləs/","This broken tool is useless.","Dụng cụ hỏng này không còn hữu ích."],["Fabric","Vải; chất liệu","Cotton is a soft fabric.","Cotton là một loại vải mềm.","/ˈfæbrɪk/","Cotton is a soft fabric.","Cotton là một loại vải mềm."],["Unique","Độc đáo","Her design is unique.","Thiết kế của cô ấy rất độc đáo.","/juˈniːk/","Her design is unique.","Thiết kế của cô ấy rất độc đáo."],["Collection","Bộ sưu tập","She launched a new collection.","Cô ấy ra mắt bộ sưu tập mới.","/kəˈlekʃən/","She launched a new collection.","Cô ấy ra mắt bộ sưu tập mới."],["Practical","Thiết thực; thực tế","These shoes are practical.","Đôi giày này rất thiết thực.","/ˈpræktɪkəl/","These shoes are practical.","Đôi giày này rất thiết thực."],["Confidence","Sự tự tin","Practice builds confidence.","Luyện tập giúp xây dựng sự tự tin.","/ˈkɑnfədəns/","Practice builds confidence.","Luyện tập giúp xây dựng sự tự tin."],["Combine","Kết hợp","We combine different colors.","Chúng tôi kết hợp các màu khác nhau.","/kəmˈbaɪn/","We combine different colors.","Chúng tôi kết hợp các màu khác nhau."],["Focus on","Tập trung vào","Focus on your goals.","Hãy tập trung vào mục tiêu của bạn.","/ˈfoʊkəs ɑn/","Focus on your goals.","Hãy tập trung vào mục tiêu của bạn."],["Not a fan of","Không thích lắm","I'm not a fan of loud music.","Tôi không thích nhạc lớn lắm.","/nɑt ə fæn əv/","I'm not a fan of loud music.","Tôi không thích nhạc lớn lắm."],["Keep an eye on","Để mắt; theo dõi","Keep an eye on the machine.","Hãy để mắt đến máy móc.","/kiːp ən aɪ ɑn/","Keep an eye on the machine.","Hãy để mắt đến máy móc."],["Over the top","Quá mức; phô trương","His outfit is over the top.","Trang phục của anh ấy quá phô trương.","/ˈoʊvər ðə tɑp/","His outfit is over the top.","Trang phục của anh ấy quá phô trương."],["Give someone a hand","Giúp đỡ ai đó","Can you give me a hand?","Bạn có thể giúp tôi không?","/ɡɪv ˈsʌmwʌn ə hænd/","Can you give me a hand?","Bạn có thể giúp tôi không?"],["Not crazy about","Không thích lắm","I'm not crazy about that idea.","Tôi không thích ý tưởng đó lắm.","/nɑt ˈkreɪzi əˈbaʊt/","I'm not crazy about that idea.","Tôi không thích ý tưởng đó lắm."],["Dying to","Rất muốn; nóng lòng","I'm dying to see my family.","Tôi nóng lòng gặp gia đình.","/ˈdaɪɪŋ tu/","I'm dying to see my family.","Tôi nóng lòng gặp gia đình."],["All the rage","Đang rất thịnh hành","These shoes are all the rage.","Đôi giày này đang rất thịnh hành.","/ɔl ðə reɪdʒ/","These shoes are all the rage.","Đôi giày này đang rất thịnh hành."],["Turn heads","Thu hút sự chú ý","Her outfit turned heads.","Trang phục của cô ấy thu hút ánh nhìn.","/tɝn hedz/","Her outfit turned heads.","Trang phục của cô ấy thu hút ánh nhìn."],["Hot topic","Chủ đề được bàn luận nhiều","AI is a hot topic.","AI là chủ đề được quan tâm.","/hɑt ˈtɑpɪk/","AI is a hot topic.","AI là chủ đề được quan tâm."],["Must-haves","Những món đồ cần có","Safety shoes are must-haves.","Giày bảo hộ là món đồ cần có.","/ˈmʌst hævz/","Safety shoes are must-haves.","Giày bảo hộ là món đồ cần có."],["Hot on the heels of","Ngay sau một sự kiện","The announcement came hot on the heels of the meeting.","Thông báo được đưa ra ngay sau cuộc họp.","/hɑt ɑn ðə hiːlz əv/","News came hot on the heels of the vote.","Tin tức xuất hiện ngay sau cuộc bỏ phiếu."],["Afford","Có đủ khả năng chi trả","I can afford this course.","Tôi đủ khả năng chi trả khóa học này.","/əˈfɔrd/","I can afford this course.","Tôi đủ khả năng chi trả khóa học này."],["Debt","Khoản nợ (b câm)","He is paying off his debt.","Anh ấy đang trả dần khoản nợ.","/det/","He is paying off his debt.","Anh ấy đang trả dần khoản nợ."],["Encourage","Khuyến khích","My teacher encourages me.","Giáo viên khuyến khích tôi.","/ɪnˈkɝɪdʒ/","My teacher encourages me.","Giáo viên khuyến khích tôi."],["Minimum wage","Mức lương tối thiểu","Some workers earn minimum wage.","Một số người lao động nhận lương tối thiểu.","/ˈmɪnəməm weɪdʒ/","Some workers earn minimum wage.","Một số người lao động nhận lương tối thiểu."],["Payment","Khoản thanh toán","I make a monthly payment.","Tôi thanh toán một khoản mỗi tháng.","/ˈpeɪmənt/","I make a monthly payment.","Tôi thanh toán một khoản mỗi tháng."],["Save money","Tiết kiệm tiền","I save money every week.","Tôi tiết kiệm tiền mỗi tuần.","/seɪv ˈmʌni/","I save money every week.","Tôi tiết kiệm tiền mỗi tuần."],["Savings","Tiền tiết kiệm","I keep my savings in the bank.","Tôi giữ tiền tiết kiệm trong ngân hàng.","/ˈseɪvɪŋz/","I keep my savings in the bank.","Tôi giữ tiền tiết kiệm trong ngân hàng."],["Service","Dịch vụ (số nhiều: services)","We provide good service.","Chúng tôi cung cấp dịch vụ tốt.","/ˈsɝvɪs/","We provide good service.","Chúng tôi cung cấp dịch vụ tốt."],["Financial decisions","Các quyết định tài chính","We make financial decisions.","Chúng tôi đưa ra các quyết định tài chính.","/faɪˈnænʃəl dɪˈsɪʒənz/","Make wise financial decisions.","Hãy đưa ra quyết định tài chính sáng suốt."],["Loan","Khoản vay","She applied for a loan.","Cô ấy đã nộp đơn xin vay.","/loʊn/","She applied for a loan.","Cô ấy đã nộp đơn xin vay."],["Millionaire","Triệu phú","He became a millionaire.","Anh ấy trở thành triệu phú.","/ˌmɪljəˈner/","He became a millionaire.","Anh ấy trở thành triệu phú."],["Raise money","Huy động; quyên góp tiền","We raise money for charity.","Chúng tôi quyên góp tiền cho từ thiện.","/reɪz ˈmʌni/","We raise money for charity.","Chúng tôi quyên góp tiền cho từ thiện."],["Pay a fine","Nộp tiền phạt","He had to pay a fine.","Anh ấy phải nộp tiền phạt.","/peɪ ə faɪn/","He had to pay a fine.","Anh ấy phải nộp tiền phạt."],["Spend money","Tiêu tiền","I spend money on food.","Tôi tiêu tiền vào thức ăn.","/spend ˈmʌni/","I spend money on food.","Tôi tiêu tiền vào thức ăn."],["Lose money","Mất tiền; thua lỗ","The company lost money.","Công ty bị thua lỗ.","/luːz ˈmʌni/","The company lost money.","Công ty bị thua lỗ."],["Pay back","Trả lại tiền đã vay","I'll pay back the loan.","Tôi sẽ trả lại khoản vay.","/peɪ bæk/","I'll pay back the loan.","Tôi sẽ trả lại khoản vay."],["Borrow money","Vay tiền","I borrowed money from a friend.","Tôi vay tiền từ một người bạn.","/ˈbɑroʊ ˈmʌni/","I borrowed money from a friend.","Tôi vay tiền từ một người bạn."],["Owe money","Nợ tiền","I owe money to the bank.","Tôi nợ tiền ngân hàng.","/oʊ ˈmʌni/","I owe money to the bank.","Tôi nợ tiền ngân hàng."],["Make money","Kiếm tiền","She wants to make money.","Cô ấy muốn kiếm tiền.","/meɪk ˈmʌni/","She wants to make money.","Cô ấy muốn kiếm tiền."],["Pay in cash","Trả bằng tiền mặt","Can I pay in cash?","Tôi có thể trả bằng tiền mặt không?","/peɪ ɪn kæʃ/","Can I pay in cash?","Tôi có thể trả bằng tiền mặt không?"],["Pay off a debt","Trả hết nợ","I paid off a debt last month.","Tôi đã trả hết một khoản nợ tháng trước.","/peɪ ɔf ə det/","I paid off a debt last month.","Tôi đã trả hết một khoản nợ tháng trước."],["Sense of responsibility","Ý thức trách nhiệm","He has a sense of responsibility.","Anh ấy có ý thức trách nhiệm.","/sens əv rɪˌspɑnsəˈbɪləti/","Show a sense of responsibility.","Hãy thể hiện ý thức trách nhiệm."],["Decision","Quyết định","I made a difficult decision.","Tôi đã đưa ra một quyết định khó khăn.","/dɪˈsɪʒən/","I made a difficult decision.","Tôi đã đưa ra một quyết định khó khăn."],["Manage your spending","Quản lý chi tiêu","Learn to manage your spending.","Hãy học cách quản lý chi tiêu.","/ˈmænɪdʒ jər ˈspendɪŋ/","Learn to manage your spending.","Hãy học cách quản lý chi tiêu."],["Public transportation","Giao thông công cộng","I use public transportation.","Tôi sử dụng giao thông công cộng.","/ˈpʌblɪk ˌtrænspərˈteɪʃən/","I use public transportation.","Tôi sử dụng giao thông công cộng."],["Weekday","Ngày trong tuần (thứ Hai–Sáu)","I work every weekday.","Tôi làm việc mỗi ngày trong tuần.","/ˈwiːkdeɪ/","I work every weekday.","Tôi làm việc mỗi ngày trong tuần."],["Get stuck in traffic","Bị kẹt xe","I got stuck in traffic.","Tôi bị kẹt xe.","/ɡet stʌk ɪn ˈtræfɪk/","I got stuck in traffic.","Tôi bị kẹt xe."],["Traffic delay","Chậm trễ do giao thông","We had a traffic delay.","Chúng tôi bị chậm trễ do giao thông.","/ˈtræfɪk dɪˈleɪ/","We had a traffic delay.","Chúng tôi bị chậm trễ do giao thông."],["Comfortable","Thoải mái","The train is comfortable.","Tàu rất thoải mái.","/ˈkʌmftərbəl/","The train is comfortable.","Tàu rất thoải mái."],["Cost","Chi phí; có giá","What is the total cost?","Tổng chi phí là bao nhiêu?","/kɔst/","What is the total cost?","Tổng chi phí là bao nhiêu?"],["Quality of service","Chất lượng dịch vụ","We improve the quality of service.","Chúng tôi cải thiện chất lượng dịch vụ.","/ˈkwɑləti əv ˈsɝvɪs/","Check the quality of service.","Hãy kiểm tra chất lượng dịch vụ."],["Willing to","Sẵn lòng","I'm willing to learn.","Tôi sẵn lòng học hỏi.","/ˈwɪlɪŋ tu/","I'm willing to learn.","Tôi sẵn lòng học hỏi."],["Ticket","Vé","I need a train ticket.","Tôi cần một vé tàu.","/ˈtɪkɪt/","I need a train ticket.","Tôi cần một vé tàu."],["Fare","Giá vé","How much is the bus fare?","Giá vé xe buýt là bao nhiêu?","/fer/","How much is the bus fare?","Giá vé xe buýt là bao nhiêu?"],["Commute","Đi lại thường xuyên giữa nhà và nơi làm/học","I commute to work by car.","Tôi đi làm bằng ô tô.","/kəˈmjuːt/","I commute to work by car.","Tôi đi làm bằng ô tô."],["Receipt","Biên lai (p câm)","Please keep your receipt.","Vui lòng giữ biên lai.","/rɪˈsiːt/","Please keep your receipt.","Vui lòng giữ biên lai."],["Answer","Trả lời; câu trả lời (w câm)","Please answer the question.","Vui lòng trả lời câu hỏi.","/ˈænsər/","Please answer the question.","Vui lòng trả lời câu hỏi."],["Know","Biết (k câm)","I know the answer.","Tôi biết câu trả lời.","/noʊ/","I know the answer.","Tôi biết câu trả lời."],["Write","Viết (w câm)","Write your name here.","Hãy viết tên bạn ở đây.","/raɪt/","Write your name here.","Hãy viết tên bạn ở đây."],["Often","Thường xuyên (t có thể câm)","I often take the bus.","Tôi thường đi xe buýt.","/ˈɔfən/","I often take the bus.","Tôi thường đi xe buýt."],["Paraphrase","Diễn đạt lại","Can you paraphrase this sentence?","Bạn có thể diễn đạt lại câu này không?","/ˈpærəfreɪz/","Can you paraphrase this sentence?","Bạn có thể diễn đạt lại câu này không?"],["Motivate","Thúc đẩy; tạo động lực","My family motivates me.","Gia đình tạo động lực cho tôi.","/ˈmoʊtəveɪt/","My family motivates me.","Gia đình tạo động lực cho tôi."],["Responsibility","Trách nhiệm","Safety is our responsibility.","An toàn là trách nhiệm của chúng tôi.","/rɪˌspɑnsəˈbɪləti/","Safety is our responsibility.","An toàn là trách nhiệm của chúng tôi."],["Manufacture","Sản xuất; chế tạo","They manufacture metal parts.","Họ sản xuất các chi tiết kim loại.","/ˌmænjəˈfæktʃər/","They manufacture metal parts.","Họ sản xuất các chi tiết kim loại."],["Defect","Lỗi; khuyết tật","We found a defect.","Chúng tôi phát hiện một lỗi.","/ˈdiːfekt/","We found a defect.","Chúng tôi phát hiện một lỗi."],["Specification","Thông số kỹ thuật; yêu cầu kỹ thuật","Check the specification.","Hãy kiểm tra thông số kỹ thuật.","/ˌspesəfɪˈkeɪʃən/","Check the specification.","Hãy kiểm tra thông số kỹ thuật."],["Tolerance","Dung sai; sự khoan dung","Check the required tolerance.","Hãy kiểm tra dung sai yêu cầu.","/ˈtɑlərəns/","Check the required tolerance.","Hãy kiểm tra dung sai yêu cầu."],["Precision","Độ chính xác cao; sự chuẩn xác","CNC requires precision.","CNC đòi hỏi độ chuẩn xác.","/prɪˈsɪʒən/","CNC requires precision.","CNC đòi hỏi độ chuẩn xác."],["Work order","Lệnh sản xuất; phiếu công việc","Read the work order first.","Hãy đọc lệnh sản xuất trước.","/ˈwɝk ˌɔrdər/","Read the work order first.","Hãy đọc lệnh sản xuất trước."],["Meet expectations","Đáp ứng kỳ vọng","We meet customer expectations.","Chúng tôi đáp ứng kỳ vọng khách hàng.","/miːt ˌekspekˈteɪʃənz/","We meet customer expectations.","Chúng tôi đáp ứng kỳ vọng khách hàng."],["Take ownership","Chủ động chịu trách nhiệm","Take ownership of your work.","Hãy chủ động chịu trách nhiệm về công việc của bạn.","/teɪk ˈoʊnərʃɪp/","Take ownership of this task.","Hãy chủ động chịu trách nhiệm việc này."],["Learn the ropes","Học cách làm quen công việc","I'm learning the ropes.","Tôi đang học cách làm quen công việc.","/lɝn ðə roʊps/","I'm learning the ropes.","Tôi đang học cách làm quen công việc."]];
function localDay(date=new Date()) {
  const parts = new Intl.DateTimeFormat("en-US",{timeZone:TZ,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(date);
  const p = Object.fromEntries(parts.map(x=>[x.type,x.value]));
  return p.year+"-"+p.month+"-"+p.day;
}
function dateAt(s) { return new Date(s+"T00:00:00Z"); }
function dayAt(ms) { return new Date(ms).toISOString().slice(0,10); }
function formatDay(s) { return s.slice(8,10)+"/"+s.slice(5,7); }
function mode(s) {
  if(s<START) return "before";
  if(s>=EFFECTIVE&&s.slice(8)==="24") return "review";
  if(s>=EFFECTIVE&&s.slice(8)==="25") return "test";
  return dateAt(s).getUTCDay()===0?"weekly":"daily";
}
function lessons(s) {
  const out=[];
  for(let ms=+dateAt(START);ms<=+dateAt(s);ms+=DAY){
    const date=dayAt(ms);
    if(mode(date)==="daily")out.push({date,index:out.length});
  }
  return out;
}
function readJSON(path,fallback) {
  try { return fm.fileExists(path)?JSON.parse(fm.readString(path)):fallback; } catch(e){return fallback;}
}
function writeJSON(path,obj) { try{fm.writeString(path,JSON.stringify(obj));}catch(e){console.log("Storage: "+e);} }
function valid(v) {
  return Array.isArray(v)&&v.length>=seed.length&&v.every(x=>Array.isArray(x)&&x.length===7&&x.every(y=>typeof y==="string"&&y.trim()))&&new Set(v.map(x=>x[0].trim().toLowerCase())).size===v.length;
}
function extendsList(a,b) {return a.length>=b.length&&b.every((x,i)=>x[0]===a[i][0]);}
async function source() {
  let bank=readJSON(cachePath,seed);
  if(!valid(bank)||!extendsList(bank,seed))bank=seed;
  try {
    const req=new Request(SOURCE);req.timeoutInterval=5;
    const next=await req.loadJSON();
    if(valid(next)&&extendsList(next,bank)){bank=next;writeJSON(cachePath,bank);}
    else console.log("Remote source not append-only; retaining verified cache.");
  }catch(e){console.log("Offline cache: "+e);}
  return bank;
}
function existingHistory(bank,today){
  let h=readJSON(historyPath,{});
  if(!h||Array.isArray(h)||typeof h!=="object")h={};
  const dates=Object.fromEntries(lessons(today).map(x=>[x.date,x.index]));
  // Import only matching historic records. Originals stay untouched.
  try {
    for(const name of fm.listContents(dir)){
      if(!/^(de2|daily-english).*history.*\.json$/i.test(name))continue;
      const old=readJSON(fm.joinPath(dir,name),{});
      for(const [day,value] of Object.entries(old)){
        if(!h[day]&&dates[day]!==undefined&&bank[dates[day]]&&value&&String(value.word||"").toLowerCase()===bank[dates[day]][0].toLowerCase())
          h[day]={word:bank[dates[day]][0],meaning:bank[dates[day]][1],example:bank[dates[day]][2],translation:bank[dates[day]][3],status:"imported"};
      }
    }
  }catch(e){console.log(e);}
  return h;
}
const bank=await source(), today=localDay(), history=existingHistory(bank,today);
const side=String(args.widgetParameter||"left").trim().toLowerCase()==="right"?"right":"left";
const ink=new Color("#FFF9E8"), subtle=new Color("#FFF0C7"), muted=new Color("#F5E9D3");
function line(s,t,size,bold,color){
  const a=s.addText(String(t));a.font=bold?Font.boldSystemFont(size):Font.mediumSystemFont(size);
  a.textColor=color||ink;a.lineLimit=1;a.minimumScaleFactor=0.70;return a;
}
function scriptURL(view) { const u=URLScheme.forRunningScript();return u+(u.includes("?")?"&":"?")+"view="+encodeURIComponent(view); }
function makeWidget(s,which){
  const w=new ListWidget();w.setPadding(0,0,0,0);
  const panel=w.addStack();panel.layoutVertically();panel.setPadding(5,7,5,7);
  panel.cornerRadius=14;panel.backgroundColor=new Color("#251D18",0.67);
  panel.borderColor=new Color("#FFF3D7",0.60);panel.borderWidth=1;
  panel.addSpacer();
  const list=lessons(s), m=mode(s), count=Math.min(list.length,bank.length), entry=bank[list.length-1];
  if(m==="review"||m==="test"){
    if(which==="left"){
      line(panel,m==="review"?"TEST NGÀY MAI":"TEST HÔM NAY",13,true,ink);
      line(panel,"25/"+s.slice(5,7),21,true,subtle);
    }else{
      line(panel,m==="review"?"ÔN TẬP HÔM NAY":"BẮT ĐẦU TEST",13,true,ink);
      line(panel,count+" từ · Chạm để "+(m==="review"?"ôn":"test"),12,true,subtle);
    }
    w.url=scriptURL(m);
  }else if(m==="weekly"){
    const week=list.filter(x=>+dateAt(s)-+dateAt(x.date)<=6*DAY&&bank[x.index]);
    if(which==="left"){line(panel,"ÔN TẬP TUẦN",14,true);line(panel,week.length+" từ",21,true,subtle);}
    else{line(panel,"WEEKLY REVIEW",12,true);line(panel,"Chạm để ôn",14,true,subtle);}
    w.url=scriptURL("weekly");
  }else if(m==="daily"&&entry){
    if(which==="left"){
      line(panel,"DAY "+String(list.length).padStart(3,"0")+" · "+formatDay(s),9,true,subtle);
      line(panel,entry[0],21,true);
      line(panel,entry[1],12,true);line(panel,entry[4],9,false,muted);
    } else {
      line(panel,"EXAMPLE",9,true,subtle);
      const a=line(panel,entry[5]||entry[2],13,true);a.lineLimit=2;
      const b=line(panel,entry[6]||entry[3],10,false,muted);b.lineLimit=2;
    }
    w.url=scriptURL("daily");
  }else{
    line(panel,m==="before"?"DAILY ENGLISH":"CẦN CẬP NHẬT",14,true);
    line(panel,m==="before"?"Sắp bắt đầu":"Mở để kiểm tra",12,true,subtle);
    w.url=scriptURL("review");
  }
  panel.addSpacer();
  // WidgetKit may refresh later than requested; no fixed unlock-time guarantee.
  w.refreshAfterDate=new Date(Date.now()+30*60*1000);
  return w;
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function review(view){
  let list=lessons(today).filter(x=>bank[x.index]);
  const title=view==="test"?"Monthly English Review":view==="weekly"?"Weekly Review":view==="daily"?"Daily English":"Sổ ôn tập từ vựng";
  if(view==="weekly") list=list.filter(x=>+dateAt(today)-+dateAt(x.date)<=6*DAY);
  if(view==="daily")list=list.slice(-1);
  const cards=list.map(({date,index})=>{const r=bank[index], seen=history[date]?.word===r[0];return '<article><small>DAY '+String(index+1).padStart(3,"0")+' · '+formatDay(date)+' · '+(seen?"Đã ghi nhận widget":"Theo lịch")+'</small><h2>'+escapeHTML(r[0])+'</h2><div class="ipa">'+escapeHTML(r[4])+'</div><b>'+escapeHTML(r[1])+'</b><p>'+escapeHTML(r[2])+'</p><div class="vn">'+escapeHTML(r[3])+'</div></article>';}).join("");
  const intro=view==="test"?"Hôm nay không có từ mới. Ôn danh sách rồi mở bài Monthly English Review trong ChatGPT để làm bài, nộp đáp án và được chấm. Việc mở trang này không xác nhận hoàn thành.":"Danh sách theo lịch Daily English; trạng thái cho biết widget đã tạo nội dung hay chưa có bản ghi.";
  const html='<!DOCTYPE html><html lang="vi"><meta name="viewport" content="width=device-width,initial-scale=1"><meta charset="utf-8"><style>body{font:17px -apple-system,sans-serif;background:#faf5eb;color:#30251d;padding:17px;max-width:680px;margin:auto}h1{font-size:26px;margin:8px 0}article{background:#fffcf7;border:1px solid #d7cabb;border-radius:16px;padding:15px;margin:12px 0}h2{margin:6px 0;font-size:23px;color:#36574a}.ipa,small,.vn{color:#6c5c50}p{margin:8px 0}.chip{display:inline-block;background:#eadbbf;border-radius:12px;padding:7px 12px;font-weight:bold}a{color:#36574a}</style><h1>'+title+'</h1><div class="chip">'+list.length+' từ · '+formatDay(today)+'/'+today.slice(0,4)+'</div><p>'+intro+'</p>'+cards+'</html>';
  const v=new WebView();await v.loadHTML(html);await v.present();
}
// Sync only date, day number, word and widget generation event. Never upload
// examples, personal info, tokens, preview executions, or actual learning results.
const REPO_API="https://api.github.com/repos/nvthienan25/-daily-english-history";
const KEY="daily-english-history-token-v32";
const ACK=fm.joinPath(dir,"de32-display-ack.json");
function scheduleRecords(){
  const out={};
  for(const {date,index} of lessons(today)){
    const row=bank[index];
    if(!row)continue;
    const old=history[date];
    const left=readJSON(fm.joinPath(dir,"de32-left-"+date+".json"),null);
    const right=readJSON(fm.joinPath(dir,"de32-right-"+date+".json"),null);
    if((old?.status==="widget-generated"&&old.word===row[0])||[left,right].some(x=>x?.word===row[0]&&x?.day===index+1&&x?.event==="widget-generated"))
      out[date]={day:index+1,word:row[0],event:"widget-generated"};
  }
  return out;
}
function sameRecord(x,y){return !!x&&!!y&&x.day===y.day&&x.word===y.word&&x.event===y.event;}
function checkRecordMap(records){
  if(!records||typeof records!=="object"||Array.isArray(records))throw Error("Invalid history data");
  for(const [date,x] of Object.entries(records)){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||dateAt(date).toISOString().slice(0,10)!==date||!x||!Number.isInteger(x.day)||x.day<1||typeof x.word!=="string"||!x.word||x.event!=="widget-generated")throw Error("Invalid history record");
  }
  return records;
}
function mergeRecords(remote,local){
  const merged={...checkRecordMap(remote)};
  for(const [date,x] of Object.entries(checkRecordMap(local))){
    if(merged[date]&&!sameRecord(merged[date],x))throw Error("Conflicting date "+date);
    merged[date]=x;
  }
  return Object.fromEntries(Object.entries(merged).sort(([a],[b])=>a.localeCompare(b)));
}
async function ghRequest(url,token,method="GET",body){
  const req=new Request(url);
  req.method=method;req.timeoutInterval=5;
  req.headers={"Accept":"application/vnd.github+json","Authorization":"Bearer "+token,"X-GitHub-Api-Version":"2022-11-28"};
  if(body){req.headers={...req.headers,"Content-Type":"application/json"};req.body=JSON.stringify(body);}
  let payload;
  try{payload=await req.loadJSON();}catch(e){throw Error("GitHub request failed");}
  return {status:req.response.statusCode,payload};
}
async function syncDisplay(force=false,tokenOverride=null){
  try{
    let token=tokenOverride;
    if(!token&&Keychain.contains(KEY))token=Keychain.get(KEY);
    if(!token)return {ok:false,message:"Chưa kết nối GitHub riêng tư"};
    const local=scheduleRecords();
    const ack=readJSON(ACK,{});
    if(!force&&Object.entries(local).every(([d,x])=>sameRecord(ack[d],x)))return {ok:true,message:"Đã đồng bộ"};
    // Enforce privacy on every upload; no writes to the public vocabulary repo.
    const repo=await ghRequest(REPO_API,token);
    if(repo.status!==200||repo.payload.private!==true||repo.payload.full_name!=="nvthienan25/-daily-english-history")return {ok:false,message:"Repo riêng tư chưa được cấp quyền"};
    const branch=repo.payload.default_branch;
    if(typeof branch!=="string"||!branch)return {ok:false,message:"Repo chưa có nhánh. Hãy khởi tạo README."};
    const url=REPO_API+"/contents/display-history.json";
    for(let attempt=0;attempt<2;attempt++){
      const get=await ghRequest(url+"?ref="+encodeURIComponent(branch),token);
      let remote={},sha=null;
      if(get.status===200){
        const file=get.payload;
        if(file.type!=="file"||file.encoding!=="base64"||typeof file.sha!=="string")throw Error("Invalid GitHub history file");
        const doc=JSON.parse(Data.fromBase64String(file.content.replace(/\s/g,"")).toRawString());
        if(doc.schema!==1)throw Error("Unsupported history schema");
        remote=checkRecordMap(doc.records);sha=file.sha;
      }else if(get.status!==404)return {ok:false,message:"Không đọc được lịch sử GitHub (HTTP "+get.status+")"};
      const merged=mergeRecords(remote,local);
      if(sha&&Object.keys(merged).length===Object.keys(remote).length){writeJSON(ACK,merged);return {ok:true,message:Object.keys(local).length+" ngày widget đã được đồng bộ"};}
      const body={message:"Sync Daily English widget history",branch,content:Data.fromString(JSON.stringify({schema:1,records:merged},null,2)+"\n").toBase64String()};
      if(sha)body.sha=sha;
      const put=await ghRequest(url,token,"PUT",body);
      if(put.status===200||put.status===201){writeJSON(ACK,merged);return {ok:true,message:Object.keys(local).length+" ngày widget đã được đồng bộ"};}
      if(put.status!==409&&put.status!==422)return {ok:false,message:"Không lưu được lịch sử GitHub (HTTP "+put.status+")"};
    }
    return {ok:false,message:"Xung đột cập nhật; sẽ thử lại"};
  }catch(e){return {ok:false,message:"Chưa đồng bộ. Lịch sử còn lưu trên iPhone."};}
}
async function notice(title,message){const a=new Alert();a.title=title;a.message=message;a.addAction("OK");await a.presentAlert();}
async function configureSync(){
  const a=new Alert();a.title="Kết nối GitHub riêng tư";a.message="Dán fine-grained token giới hạn repo -daily-english-history, quyền Contents Read and write. Token chỉ lưu trong Keychain iPhone.";
  a.addSecureTextField("GitHub token","");a.addAction("Kết nối");a.addCancelAction("Huỷ");
  if(await a.presentAlert()!==0)return;
  const token=a.textFieldValue(0).trim();
  if(!token.startsWith("github_pat_")){await notice("Chưa kết nối","Cần fine-grained personal access token.");return;}
  const result=await syncDisplay(true,token);
  if(result.ok)Keychain.set(KEY,token);
  await notice(result.ok?"Đã kết nối":"Chưa kết nối",result.message);
}

if(config.runsInWidget){
  const list=lessons(today), r=bank[list.length-1];
  const widget=makeWidget(today,side);
  Script.setWidget(widget);
  if(mode(today)==="daily"&&r){
    // A real widget execution, not a preview. WidgetKit decides actual screen rendering.
    history[today]={word:r[0],meaning:r[1],example:r[2],translation:r[3],status:"widget-generated"};
    writeJSON(fm.joinPath(dir,"de32-"+side+"-"+today+".json"),{day:list.length,word:r[0],event:"widget-generated"});
  }
  writeJSON(historyPath,history);
  await syncDisplay();
  Script.complete();
}else{
  writeJSON(historyPath,history);
  const view=args.queryParameters?.view;
  if(["review","test","daily","weekly"].includes(view)){await syncDisplay();await review(view);}
  else{
    const menu=new Alert();menu.title="Daily English 3.2";menu.message="Rounded Glass • "+formatDay(today)+" • "+Math.min(lessons(today).length,bank.length)+" từ theo lịch";
    ["Xem widget trái","Xem widget phải","Xem trước ngày 24 (trái)","Xem trước ngày 24 (phải)","Xem trước ngày 25 (trái)","Xem trước ngày 25 (phải)","Ôn tập tích lũy","Chia sẻ lịch sử widget","Kết nối GitHub riêng tư","Đồng bộ GitHub ngay","Ngắt kết nối GitHub"].forEach(x=>menu.addAction(x));
    menu.addCancelAction("Đóng");
    const i=await menu.presentSheet();
    let month=today.slice(0,7);if(month<"2026-12")month="2026-12";
    if(i>=0&&i<=5){const date=i>=4?month+"-25":i>=2?month+"-24":today;await makeWidget(date,i%2===0?"left":"right").presentAccessoryRectangular();}
    if(i===6)await review("review");
    if(i===7)await ShareSheet.present([JSON.stringify(history,null,2)]);
    if(i===8)await configureSync();
    if(i===9){const r=await syncDisplay(true);await notice(r.ok?"Đồng bộ thành công":"Chưa đồng bộ",r.message);}
    if(i===10){if(Keychain.contains(KEY))Keychain.remove(KEY);await notice("Đã ngắt kết nối","Lịch sử vẫn được giữ trên iPhone. Có thể kết nối lại bất cứ lúc nào.");}
  }Script.complete();
}
