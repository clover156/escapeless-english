import { LessonDay } from '../types/curriculum';
import { buildWeekLessons } from './lessonFactory';

const WEEK_397 = buildWeekLessons({
  weekNumber: 397,
  level: 'Level B2→C1',
  weekTitleVi: 'Phân tích Case Study kinh doanh quốc tế (1)',
  weekTitleEn: 'International Business Case Study Analysis (1)',
  days: [
    {
      dayNumber: 1,
      slug: 'framing-strategic-dilemma-root-causes',
      title: {
        vi: 'Định khung bài toán chiến lược & Truy tìm nguyên nhân gốc',
        en: 'Framing the Strategic Dilemma & Root Causes',
      },
      subtitle: {
        vi: 'market saturation, structural bottleneck, erode margins, diagnose',
        en: 'Separate surface symptoms from underlying strategic flaws',
      },
      goal: {
        vi: 'Chẩn đoán vấn đề cốt lõi trong một case study kinh doanh quốc tế thay vì chỉ mô tả lại triệu chứng doanh thu giảm.',
        en: 'Diagnose root strategic causes in an international business case rather than merely summarizing declining symptoms.',
      },
      intro: {
        vi: 'Khi bước vào một buổi phân tích case study chuẩn C1, sai lầm phổ biến nhất là liệt kê sự kiện rời rạc ("Doanh số quý 3 giảm 12%"). Nhà phân tích sắc bén phải định khung bài toán: đâu là bão hòa thị trường (market saturation), đâu là nút thắt cấu trúc (structural bottleneck) đang bào mòn biên lợi nhuận.',
        en: 'In C1-level case discussions, listing surface facts ("Q3 revenue fell 12%") never earns high marks. Strong analysts distinguish market saturation from internal structural bottlenecks that steadily erode margins.',
      },
      vocab: [
        {
          en: 'market saturation',
          ipa: '/ˈmɑːr.kɪt ˌsætʃ.əˈreɪ.ʃən/',
          vi: 'tình trạng bão hòa thị trường (khi nhu cầu đã gần chạm trần)',
          example: 'Facing domestic market saturation, the retailer targeted Southeast Asian mid-tier cities.',
          exampleVi: 'Trước tình trạng bão hòa thị trường nội địa, hãng bán lẻ hướng tới các đô thị hạng trung tại Đông Nam Á.',
        },
        {
          en: 'structural bottleneck',
          ipa: '/ˈstrʌk.tʃɚ.əl ˈbɑː.təl.nek/',
          vi: 'nút thắt mang tính cấu trúc (điểm nghẽn hệ thống làm chậm tăng trưởng)',
          example: 'Manual customs clearance remained a structural bottleneck across all European shipments.',
          exampleVi: 'Quy trình thông quan thủ công vẫn là nút thắt cấu trúc cản trở toàn bộ các lô hàng sang châu Âu.',
        },
        {
          en: 'erode margins',
          ipa: '/ɪˈroʊd ˈmɑːr.dʒɪnz/',
          vi: 'bào mòn biên lợi nhuận theo thời gian',
          example: 'Aggressive discounting boosted volume briefly, yet quietly continued to erode margins.',
          exampleVi: 'Việc giảm giá mạnh giúp tăng sản lượng trong ngắn hạn nhưng âm thầm tiếp tục bào mòn biên lợi nhuận.',
        },
        {
          en: 'diagnose',
          ipa: '/ˌdaɪ.əɡˈnoʊz/',
          vi: 'chẩn đoán, xác định chính xác nguyên nhân vấn đề',
          example: 'Before proposing a restructuring plan, we must accurately diagnose why enterprise renewals dropped.',
          exampleVi: 'Trước khi đề xuất tái cấu trúc, ta cần chẩn đoán chính xác vì sao tỷ lệ gia hạn của khách hàng doanh nghiệp giảm.',
        },
      ],
      patterns: [
        {
          en: 'Rather than blaming [seasonal demand], we need to [diagnose] the [structural bottleneck] that continues to [erode margins].',
          vi: 'Thay vì đổ lỗi cho [nhu cầu theo mùa], ta cần [chẩn đoán] đúng [nút thắt cấu trúc] đang tiếp tục [bào mòn biên lợi nhuận].',
        },
        {
          en: 'Once [market saturation] sets in domestically, volume growth alone cannot mask [operational inefficiency].',
          vi: 'Một khi [sự bão hòa thị trường] xuất hiện ở nội địa, tăng trưởng sản lượng đơn thuần không thể che lấp [sự kém hiệu quả vận hành].',
        },
      ],
      pronunciation: [
        {
          sound: 'saturation /ˌsætʃ.əˈreɪ.ʃən/ · diagnose /ˌdaɪ.əɡˈnoʊz/',
          ipa: '/ˌsætʃ.əˈreɪ.ʃən · ˌdaɪ.əɡˈnoʊz/',
          tip: {
            vi: 'Nhấn âm 3 RAY trong "saturation" và âm cuối NOHZ trong "diagnose" với âm /z/ rõ.',
            en: 'Stress RAY in "saturation" and finish "diagnose" on a voiced /z/ sound.',
          },
          example: 'market saturation · structural bottleneck · erode margins · diagnose',
        },
      ],
      audioLines: [
        'A strong case opening never stops at repeating headline numbers from the brief.',
        'Instead, it diagnoses whether weak performance stems from market saturation or an internal structural bottleneck.',
        'When rising fulfillment costs quietly erode margins, top-line revenue growth can look dangerously misleading.',
        'Framing the core dilemma clearly in your first thirty seconds sets up every recommendation that follows.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu định khung case study và tóm tắt miệng nguyên nhân gốc của một công ty bị sụt lợi nhuận dù doanh thu tăng.',
          en: 'Listen to the 4 framing lines and orally diagnose why a company might lose profit despite rising revenue.',
        },
      ],
      voicePromptEn: 'To diagnose why profits fell, we must look beyond market saturation to the structural bottleneck eroding margins.',
      voicePromptVi: 'Để chẩn đoán nguyên nhân lợi nhuận sụt giảm, ta phải nhìn xa hơn bão hòa thị trường để thấy nút thắt cấu trúc đang bào mòn biên lợi nhuận.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe phân tích số liệu tài chính & vận hành trong Case Study!',
        en: 'Day 2: Financial & operational diagnostics in international cases!',
      },
    },
    {
      dayNumber: 2,
      slug: 'financial-operational-diagnostics-case',
      title: {
        vi: 'Đọc vị số liệu tài chính & chi phí vận hành trong Case Study',
        en: 'Financial & Operational Diagnostics in Case Studies',
      },
      subtitle: {
        vi: 'liquidity crunch, overhead, cannibalize, disproportionate',
        en: 'Interpret cost structures, cash pressure, and revenue shifts',
      },
      goal: {
        vi: 'Nghe hiểu và giải thích chính xác các tín hiệu tài chính bất ổn như thiếu hụt thanh khoản, chi phí cố định phình to hay tự ăn thị phần.',
        en: 'Identify financial warning signs including liquidity crunches, bloated overhead, and product cannibalization.',
      },
      intro: {
        vi: 'Trong phần nghe phân tích tình huống doanh nghiệp, giám khảo C1 thường kiểm tra khả năng nhận ra mối quan hệ nhân-quả ẩn sau số liệu: dòng tiền bị nghẽn (liquidity crunch), chi phí vận hành chung (overhead) phình to hay sản phẩm mới tự ăn mòn (cannibalize) dòng chủ lực.',
        en: 'C1 business listening often tests whether you grasp financial cause and effect—such as a liquidity crunch, swelling overhead, or a new tier cannibalizing flagship sales.',
      },
      vocab: [
        {
          en: 'liquidity crunch',
          ipa: '/lɪˈkwɪd.ə.t̬i krʌntʃ/',
          vi: 'cơn khát thanh khoản (thiếu tiền mặt ngắn hạn dù tài sản hoặc sổ sách vẫn có lãi)',
          example: 'Slow invoice collections triggered a severe liquidity crunch right before peak inventory season.',
          exampleVi: 'Việc thu hồi công nợ chậm đã châm ngòi cho cơn khát thanh khoản nghiêm trọng ngay trước mùa nhập hàng cao điểm.',
        },
        {
          en: 'overhead',
          ipa: '/ˈoʊ.vɚ.hed/',
          vi: 'chi phí vận hành gián tiếp / chi phí quản lý cố định',
          example: 'Closing three underperforming regional offices cut fixed overhead by nearly eighteen percent.',
          exampleVi: 'Đóng cửa ba văn phòng khu vực kém hiệu quả giúp cắt giảm chi phí cố định gần mười tám phần trăm.',
        },
        {
          en: 'cannibalize',
          ipa: '/ˈkæn.ɪ.bəl.aɪz/',
          vi: 'tự ăn thịt lẫn nhau (sản phẩm mới hút mất khách hàng của sản phẩm cũ cùng hãng)',
          example: 'Analysts warned that the budget subscription could cannibalize our higher-margin enterprise plan.',
          exampleVi: 'Giới phân tích cảnh báo gói thuê bao giá rẻ có thể tự hút mất khách của gói doanh nghiệp biên lợi nhuận cao.',
        },
        {
          en: 'disproportionate',
          ipa: '/ˌdɪs.prəˈpɔːr.ʃən.ət/',
          vi: 'mất cân xứng, quá mức tương xứng so với phần còn lại',
          example: 'Two legacy territories absorbed a disproportionate share of customer-support spending.',
          exampleVi: 'Hai thị trường cũ chiếm một tỷ trọng chi phí hỗ trợ khách hàng mất cân xứng hoàn toàn.',
        },
      ],
      patterns: [
        {
          en: 'Although the flagship line looks profitable on paper, soaring [overhead] and [disproportionate] logistics costs point to a [liquidity crunch].',
          vi: 'Dù dòng sản phẩm chủ lực trông có lãi trên giấy, [chi phí cố định] tăng vọt và chi phí hậu cần [mất cân xứng] đang báo hiệu một [cơn khát thanh khoản].',
        },
      ],
      pronunciation: [
        {
          sound: 'liquidity /lɪˈkwɪd.ə.t̬i/ · disproportionate /ˌdɪs.prəˈpɔːr.ʃən.ət/',
          ipa: '/lɪˈkwɪd.ə.t̬i · ˌdɪs.prəˈpɔːr.ʃən.ət/',
          tip: {
            vi: 'Nhấn âm KWID trong "liquidity" và POR trong "disproportionate".',
            en: 'Stress KWID in "liquidity" and POR in "disproportionate".',
          },
          example: 'liquidity crunch · overhead · cannibalize · disproportionate',
        },
      ],
      audioLines: [
        'On paper, Nordia Homeware posted record revenue after launching its low-cost kitchenware line.',
        'Yet sixty percent of new buyers simply traded down, causing the budget tier to cannibalize flagship sales.',
        'Meanwhile, maintaining dual warehouses across four countries drove fixed overhead up by thirty-two percent.',
        'With cash tied up in slow-moving stock, the company now faces a liquidity crunch despite healthy headline sales.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn chẩn đoán tài chính của Nordia Homeware, hoàn thành 3 câu trắc nghiệm và tóm tắt lại nghịch lý "doanh thu kỷ lục nhưng thiếu tiền mặt".',
          en: 'Listen to the Nordia Homeware briefing, complete the 3-item quiz, and summarize the cash-vs-revenue paradox aloud.',
        },
      ],
      voicePromptEn: 'Because budget sales cannibalized flagship demand while overhead surged, the firm hit a liquidity crunch.',
      voicePromptVi: 'Do dòng giá rẻ tự ăn mòn nhu cầu sản phẩm chủ lực trong khi chi phí cố định tăng vọt, công ty rơi vào cơn khát thanh khoản.',
      nextDayTeaser: {
        vi: 'Ngày 3: Đánh đổi khi mở rộng xuyên biên giới & bản địa hóa!',
        en: 'Day 3: Weighing cross-border expansion & localization trade-offs!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ phân tích tài chính về Nordia Homeware và chọn đáp án đúng nhất.',
          en: 'Listen to the Nordia Homeware diagnostic and choose the most accurate answer.',
        },
        items: [
          {
            id: 'w397-d2-q1',
            audioText: 'Yet sixty percent of new buyers simply traded down, causing the budget tier to cannibalize flagship sales.',
            question: {
              vi: 'Dòng sản phẩm giá rẻ đã tác động thế nào đến doanh số chủ lực của Nordia?',
              en: 'How did the budget kitchenware line affect Nordia’s core business?',
            },
            options: [
              'It attracted an entirely untapped demographic of luxury buyers',
              'It pulled existing customers away from higher-priced flagship items',
              'It eliminated warehouse costs across all four countries',
              'It forced competitors to withdraw from the European market',
            ],
            correctIndex: 1,
            explanation: {
              vi: '60% người mua mới thực chất chỉ chuyển xuống mua hàng giá rẻ, khiến dòng mới tự ăn mòn (cannibalize) doanh số chủ lực.',
              en: 'Sixty percent of buyers traded down, meaning the budget line cannibalized flagship revenue.',
            },
          },
          {
            id: 'w397-d2-q2',
            audioText: 'Meanwhile, maintaining dual warehouses across four countries drove fixed overhead up by thirty-two percent.',
            question: {
              vi: 'Nguyên nhân nào làm chi phí cố định (overhead) tăng 32%?',
              en: 'What drove the thirty-two percent spike in fixed overhead?',
            },
            options: [
              'Increasing executive bonuses across headquarters',
              'Running two separate warehouse systems across four markets',
              'Paying unexpected tariffs on imported raw glass',
              'Doubling the digital advertising budget in Q4',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Việc duy trì hệ thống kho kép (dual warehouses) tại bốn quốc gia đã đẩy chi phí cố định tăng 32%.',
              en: 'Operating dual warehouses across four countries pushed fixed overhead up by 32%.',
            },
          },
          {
            id: 'w397-d2-q3',
            audioText: 'With cash tied up in slow-moving stock, the company now faces a liquidity crunch despite healthy headline sales.',
            question: {
              vi: 'Nghịch lý hiện tại của Nordia Homeware là gì?',
              en: 'What financial paradox is Nordia Homeware currently facing?',
            },
            options: [
              'Strong reported sales alongside an acute shortage of available cash',
              'High cash reserves alongside collapsing customer interest',
              'Zero inventory alongside soaring export demand',
              'Declining overhead alongside rapid employee turnover',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Doanh số bề nổi vẫn cao nhưng tiền mặt bị chôn trong hàng tồn kho chậm luân chuyển, gây ra thiếu hụt thanh khoản.',
              en: 'Headline revenue looks strong, yet cash locked in slow-moving stock has created a liquidity crunch.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'cross-border-expansion-localization-tradeoffs',
      title: {
        vi: 'Đánh giá rủi ro mở rộng quốc tế & chiến lược bản địa hóa',
        en: 'Evaluating Cross-Border Expansion Trade-Offs',
      },
      subtitle: {
        vi: 'regulatory hurdle, localize, joint venture, mitigate',
        en: 'Balance speed to market against compliance and local fit',
      },
      goal: {
        vi: 'Phân tích ưu nhược điểm giữa việc tự mở chi nhánh toàn phần và lập liên doanh (joint venture) khi vượt rào cản pháp lý nước ngoài.',
        en: 'Compare wholly owned entry against joint ventures when navigating foreign regulatory hurdles.',
      },
      intro: {
        vi: 'Mở rộng ra thị trường mới không bao giờ chỉ là "nhân bản mô hình cũ". Rào cản pháp lý (regulatory hurdle), thói quen tiêu dùng bản địa và chi phí tuân thủ buộc ban lãnh đạo phải cân nhắc liên doanh (joint venture) để giảm thiểu rủi ro (mitigate).',
        en: 'International expansion is rarely copy-and-paste. Regulatory hurdles and cultural nuances often force leaders to weigh joint ventures to localize faster and mitigate exposure.',
      },
      vocab: [
        {
          en: 'regulatory hurdle',
          ipa: '/ˈreɡ.jə.lə.tɔːr.i ˈhɝː.dəl/',
          vi: 'rào cản pháp lý / quy định cấp phép của cơ quan quản lý',
          example: 'Data-residency mandates proved a tougher regulatory hurdle than the fintech startup anticipated.',
          exampleVi: 'Quy định lưu trữ dữ liệu nội địa hóa là rào cản pháp lý khó nhằn hơn nhiều so với dự tính của startup fintech.',
        },
        {
          en: 'localize',
          ipa: '/ˈloʊ.kə.laɪz/',
          vi: 'bản địa hóa (điều chỉnh sản phẩm, thông điệp, vận hành theo thị trường địa phương)',
          example: 'Successful food-delivery platforms localize both payment methods and courier incentives.',
          exampleVi: 'Các nền tảng giao đồ ăn thành công đều bản địa hóa cả phương thức thanh toán lẫn cơ chế thưởng cho tài xế.',
        },
        {
          en: 'joint venture',
          ipa: '/dʒɔɪnt ˈven.tʃɚ/',
          vi: 'liên doanh (hợp tác góp vốn lập pháp nhân chung với đối tác địa phương)',
          example: 'Forming a joint venture with a domestic distributor cut market-entry lead time in half.',
          exampleVi: 'Lập liên doanh với nhà phân phối nội địa giúp rút ngắn một nửa thời gian thâm nhập thị trường.',
        },
        {
          en: 'mitigate',
          ipa: '/ˈmɪt̬.ə.ɡeɪt/',
          vi: 'giảm thiểu, làm dịu bớt mức độ rủi ro hoặc thiệt hại',
          example: 'Phased licensing agreements help mitigate upfront capital risk in unfamiliar jurisdictions.',
          exampleVi: 'Thỏa thuận nhượng quyền theo giai đoạn giúp giảm thiểu rủi ro vốn ban đầu ở các khu vực pháp lý lạ lẫm.',
        },
      ],
      patterns: [
        {
          en: 'To clear the [regulatory hurdle] and [mitigate] execution risk, entering via a [joint venture] lets us [localize] far faster.',
          vi: 'Để vượt qua [rào cản pháp lý] và [giảm thiểu] rủi ro triển khai, việc thâm nhập qua [liên doanh] giúp ta [bản địa hóa] nhanh hơn hẳn.',
        },
      ],
      pronunciation: [
        {
          sound: 'regulatory /ˈreɡ.jə.lə.tɔːr.i/ · mitigate /ˈmɪt̬.ə.ɡeɪt/',
          ipa: '/ˈreɡ.jə.lə.tɔːr.i · ˈmɪt̬.ə.ɡeɪt/',
          tip: {
            vi: 'Đọc rõ âm /jə/ sau "reg-" trong "regulatory": REG-yuh-luh-tor-ee.',
            en: 'Articulate the /jə/ glide in "regulatory": REG-yuh-luh-tor-ee.',
          },
          example: 'regulatory hurdle · localize · joint venture · mitigate',
        },
      ],
      audioLines: [
        'Going solo into a highly regulated market preserves control, yet leaves you exposed to costly delays.',
        'Every unexpected regulatory hurdle burns runway while competitors quietly capture local trust.',
        'By structuring a joint venture with an established partner, a foreign entrant can localize pricing and compliance rapidly.',
        'The trade-off is shared governance—a fair price when it meaningfully mitigates capital risk.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 lý do nên chọn liên doanh thay vì tự mở 100% vốn khi vào thị trường có nhiều rào cản pháp lý.',
          en: 'Listen and articulate one reason a joint venture beats solo entry in a tightly regulated market.',
        },
      ],
      voicePromptEn: 'Partnering in a joint venture helps localize operations quickly and mitigate early regulatory hurdles.',
      voicePromptVi: 'Hợp tác theo mô hình liên doanh giúp bản địa hóa vận hành nhanh và giảm thiểu các rào cản pháp lý ban đầu.',
      nextDayTeaser: {
        vi: 'Ngày 4: Đánh giá rủi ro chuỗi cung ứng & biến động vĩ mô!',
        en: 'Day 4: Supply chain fragility & macro risk assessment!',
      },
    },
    {
      dayNumber: 4,
      slug: 'supply-chain-macro-risk-resilience',
      title: {
        vi: 'Phân tích đứt gãy chuỗi cung ứng & phương án dự phòng',
        en: 'Assessing Supply Chain & Macro Risk',
      },
      subtitle: {
        vi: 'geopolitical volatility, single-source dependency, contingency, resilience',
        en: 'Spot hidden fragility in lean global operations',
      },
      goal: {
        vi: 'Phân tích sự đánh đổi giữa tối ưu chi phí tinh gọn và khả năng chống chịu (resilience) trước biến động địa chính trị.',
        en: 'Evaluate the tension between ultra-lean sourcing and long-term operational resilience.',
      },
      intro: {
        vi: 'Nhiều case study quốc tế đặt câu hỏi: tại sao một chuỗi cung ứng từng đạt hiệu suất tối ưu bỗng sụp đổ chỉ sau một cú sốc cảng biển? Câu trả lời thường nằm ở sự phụ thuộc đơn nguồn (single-source dependency) và thiếu kịch bản dự phòng (contingency).',
        en: 'Global cases frequently ask why a once-efficient supply chain collapses after a single port disruption. The culprit is usually single-source dependency paired with weak contingency planning.',
      },
      vocab: [
        {
          en: 'geopolitical volatility',
          ipa: '/ˌdʒiː.oʊ.pəˈlɪt̬.ɪ.kəl ˌvɑː.ləˈtɪl.ə.t̬i/',
          vi: 'biến động địa chính trị khó lường (thuế quan, xung đột, lệnh cấm vận)',
          example: 'Geopolitical volatility forced electronics makers to diversify assembly hubs across three regions.',
          exampleVi: 'Biến động địa chính trị buộc các hãng điện tử phải đa dạng hóa trung tâm lắp ráp sang ba khu vực.',
        },
        {
          en: 'single-source dependency',
          ipa: '/ˈsɪŋ.ɡəl sɔːrs dɪˈpen.dən.si/',
          vi: 'sự phụ thuộc vào một nhà cung cấp hoặc một khu vực duy nhất',
          example: 'Relying on one specialty-resin plant created an unacceptable single-source dependency.',
          exampleVi: 'Việc phụ thuộc vào một nhà máy nhựa chuyên dụng duy nhất tạo ra rủi ro đơn nguồn không thể chấp nhận.',
        },
        {
          en: 'contingency',
          ipa: '/kənˈtɪn.dʒən.si/',
          vi: 'phương án dự phòng cho tình huống bất ngờ',
          example: 'Every cross-border rollout brief must include a realistic port-strike contingency.',
          exampleVi: 'Mọi hồ sơ triển khai xuyên biên giới đều phải kèm phương án dự phòng thực tế nếu cảng đình công.',
        },
        {
          en: 'resilience',
          ipa: '/rɪˈzɪl.jəns/',
          vi: 'khả năng chống chịu và phục hồi nhanh sau cú sốc',
          example: 'Holding modest buffer stock sacrifices short-term efficiency to build long-term resilience.',
          exampleVi: 'Giữ lượng tồn kho đệm vừa phải đánh đổi hiệu suất ngắn hạn để xây dựng khả năng chống chịu dài hạn.',
        },
      ],
      patterns: [
        {
          en: 'Eliminating [single-source dependency] requires an upfront [contingency] investment, yet it safeguards supply-chain [resilience] amid [geopolitical volatility].',
          vi: 'Xóa bỏ [sự phụ thuộc đơn nguồn] đòi hỏi đầu tư [dự phòng] trước, nhưng bảo vệ [sức chống chịu] chuỗi cung ứng giữa [biến động địa chính trị].',
        },
      ],
      pronunciation: [
        {
          sound: 'contingency /kənˈtɪn.dʒən.si/ · resilience /rɪˈzɪl.jəns/',
          ipa: '/kənˈtɪn.dʒən.si · rɪˈzɪl.jəns/',
          tip: {
            vi: 'Nhấn âm TIN trong "contingency" và ZIL trong "resilience".',
            en: 'Stress TIN in "contingency" and ZIL in "resilience".',
          },
          example: 'geopolitical volatility · single-source dependency · contingency · resilience',
        },
      ],
      audioLines: [
        'Ultra-lean procurement looks brilliant during stable years because it minimizes idle inventory.',
        'However, geopolitical volatility exposes the hidden cost of single-source dependency overnight.',
        'Without pre-vetted backup suppliers, a regional disruption halts global deliveries for months.',
        'True operational resilience treats contingency capacity as strategic insurance, not wasted overhead.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng tiếng Anh vì sao dự phòng không phải là lãng phí chi phí.',
          en: 'Listen and explain in English why contingency capacity is strategic insurance rather than waste.',
        },
      ],
      voicePromptEn: 'Amid geopolitical volatility, reducing single-source dependency with a clear contingency plan builds resilience.',
      voicePromptVi: 'Giữa biến động địa chính trị, việc giảm phụ thuộc đơn nguồn bằng kế hoạch dự phòng rõ ràng sẽ tạo nên sức chống chịu.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp phương án & Đưa ra khuyến nghị điều hành sắc bén!',
        en: 'Day 5: Synthesizing strategic options & executive recommendations!',
      },
    },
    {
      dayNumber: 5,
      slug: 'synthesizing-strategic-options-recommendations',
      title: {
        vi: 'Tổng hợp phương án & Khuyến nghị chiến lược cấp điều hành',
        en: 'Synthesizing Strategic Options & Executive Recommendations',
      },
      subtitle: {
        vi: 'pivot, viable, trade-off, decisive',
        en: 'Commit to a clear recommendation and own its downsides',
      },
      goal: {
        vi: 'Trình bày mạch lạc khuyến nghị cuối cùng cho một case study bằng cách so sánh tính khả thi (viable) và thừa nhận thẳng thắn mặt đánh đổi (trade-off).',
        en: 'Deliver a decisive executive recommendation by weighing viable options and acknowledging explicit trade-offs.',
      },
      intro: {
        vi: 'Một lỗi phổ biến khi kết luận case study là "ba phải"—muốn giữ cả hai phương án mà không dám chọn hướng đi rõ ràng. Ở trình độ C1, bạn cần chốt phương án khả thi nhất (viable), chỉ rõ khi nào cần xoay trục (pivot) và chứng minh bạn kiểm soát được mặt đánh đổi (trade-off).',
        en: 'Sitting on the fence weakens any case conclusion. C1 speakers commit to the most viable path, explain whether a strategic pivot is warranted, and address every trade-off head-on.',
      },
      vocab: [
        {
          en: 'pivot',
          ipa: '/ˈpɪv.ət/',
          vi: 'xoay trục chiến lược (chuyển hướng mô hình hoặc phân khúc mục tiêu)',
          example: 'Rather than abandoning the region, leadership executed a disciplined pivot toward B2B distribution.',
          exampleVi: 'Thay vì rút khỏi khu vực, ban lãnh đạo đã thực hiện cú xoay trục kỷ luật sang kênh phân phối B2B.',
        },
        {
          en: 'viable',
          ipa: '/ˈvaɪ.ə.bəl/',
          vi: 'khả thi, có thể vận hành và sinh lời thực tế',
          example: 'Direct-to-consumer shipping proved economically viable only above a forty-dollar basket size.',
          exampleVi: 'Mô hình giao thẳng tới tay người tiêu dùng chỉ khả thi về mặt kinh tế khi giá trị đơn vượt bốn mươi đô la.',
        },
        {
          en: 'trade-off',
          ipa: '/ˈtreɪd.ɔːf/',
          vi: 'sự đánh đổi (được mặt này thì phải chấp nhận hy sinh mặt kia)',
          example: 'Every pricing decision involves an explicit trade-off between near-term margin and market share.',
          exampleVi: 'Mọi quyết định định giá đều hàm chứa sự đánh đổi rõ ràng giữa biên lợi nhuận ngắn hạn và thị phần.',
        },
        {
          en: 'decisive',
          ipa: '/dɪˈsaɪ.sɪv/',
          vi: 'dứt khoát, mang tính quyết định bước ngoặt',
          example: 'The board praised her decisive action in divesting non-core assets before debt matured.',
          exampleVi: 'Hội đồng quản trị đánh giá cao hành động dứt khoát của bà khi thoái vốn khỏi tài sản ngoài cốt lõi trước kỳ đáo hạn nợ.',
        },
      ],
      patterns: [
        {
          en: 'Option B is the only commercially [viable] path; while the [trade-off] is slower expansion, a [decisive] [pivot] protects cash flow.',
          vi: 'Phương án B là hướng đi [khả thi] thương mại duy nhất; dù [sự đánh đổi] là mở rộng chậm hơn, cú [xoay trục] [dứt khoát] này bảo vệ dòng tiền.',
        },
      ],
      pronunciation: [
        {
          sound: 'viable /ˈvaɪ.ə.bəl/ · decisive /dɪˈsaɪ.sɪv/',
          ipa: '/ˈvaɪ.ə.bəl · dɪˈsaɪ.sɪv/',
          tip: {
            vi: '"Viable" có 3 âm tiết (VAI-uh-buhl); "decisive" nhấn âm SAI với âm /s/ nhẹ, không đọc /z/.',
            en: '"Viable" has 3 syllables (VAI-uh-buhl); stress SAI in "decisive" with a voiceless /s/.',
          },
          example: 'pivot · viable · trade-off · decisive',
        },
      ],
      audioLines: [
        'In an international case briefing, executives expect clarity, not an endless list of possibilities.',
        'First, eliminate options that are no longer financially viable under current cost pressures.',
        'Next, commit to a decisive recommendation—whether that means doubling down locally or executing a B2B pivot.',
        'Finally, own the unavoidable trade-off upfront so stakeholders trust your judgment under pressure.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm bài chốt khuyến nghị 45 giây cho một case study giả định, nêu rõ phương án khả thi và 1 đánh đổi đi kèm.',
          en: 'Record a 45-second executive recommendation naming the viable option and one explicit trade-off.',
        },
      ],
      voicePromptEn: 'A decisive pivot to B2B partnerships is our most viable option, even though the trade-off is slower brand visibility.',
      voicePromptVi: 'Cú xoay trục dứt khoát sang đối tác B2B là phương án khả thi nhất của chúng ta, dù sự đánh đổi là độ nhận diện thương hiệu tăng chậm hơn.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản biện & bảo vệ khuyến nghị Case Study!',
        en: 'Day 6: 8-second Speed Drill defending case study recommendations!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week397-case-diagnostics-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Bảo vệ lập luận Case Study trong 8 giây',
        en: 'Speed Drill: Defending Business Case Diagnostics',
      },
      subtitle: {
        vi: 'benchmark, salient, pragmatic, justify',
        en: 'Answer tough boardroom pushback in 8 seconds flat',
      },
      goal: {
        vi: 'Phản xạ nhanh trước các câu chất vấn gắt từ ban điều hành bằng lập luận thực tế (pragmatic) và dẫn chứng rõ ràng.',
        en: 'Respond concisely to boardroom pushback using pragmatic reasoning and salient evidence.',
      },
      intro: {
        vi: 'Bước vào Speed Drill Tuần 397! Bạn có 8 giây cho mỗi câu hỏi xoáy của hội đồng quản trị. Đừng lan man—hãy gọi tên điểm cốt lõi (salient) và bảo vệ quyết định thật thực tế (pragmatic).',
        en: 'Welcome to Week 397 Speed Drill! You have 8 seconds per executive challenge. Skip filler—highlight the most salient metric and justify a pragmatic path.',
      },
      vocab: [
        {
          en: 'benchmark',
          ipa: '/ˈbentʃ.mɑːrk/',
          vi: 'mức chuẩn đối chiếu / chuẩn mực ngành để so sánh hiệu suất',
          example: 'Our customer-acquisition payback lags the regional benchmark by four months.',
          exampleVi: 'Thời gian hoàn vốn chi phí thu hút khách hàng của ta đang chậm hơn chuẩn ngành khu vực bốn tháng.',
        },
        {
          en: 'salient',
          ipa: '/ˈseɪl.jənt/',
          vi: 'nổi bật nhất, đáng chú ý nhất, trọng yếu nhất',
          example: 'The most salient takeaway from the audit is that freight costs doubled per unit.',
          exampleVi: 'Kết luận trọng yếu nhất từ đợt kiểm toán là chi phí vận tải trên mỗi đơn vị đã tăng gấp đôi.',
        },
        {
          en: 'pragmatic',
          ipa: '/præɡˈmæt̬.ɪk/',
          vi: 'thực tế, chú trọng hiệu quả khả thi hơn là lý thuyết suông',
          example: 'Licensing our software locally was a pragmatic alternative to building a subsidiary from scratch.',
          exampleVi: 'Cấp phép phần mềm tại chỗ là giải pháp thực tế thay cho việc tự lập công ty con từ con số không.',
        },
        {
          en: 'justify',
          ipa: '/ˈdʒʌs.tə.faɪ/',
          vi: 'chứng minh tính hợp lý, giải trình thuyết phục cho một quyết định',
          example: 'Projected margin recovery within three quarters helps justify the upfront restructuring cost.',
          exampleVi: 'Mức phục hồi biên lợi nhuận dự kiến trong ba quý giúp giải trình thuyết phục cho chi phí tái cấu trúc ban đầu.',
        },
      ],
      patterns: [
        {
          en: 'The most [salient] point against that [benchmark] is that a [pragmatic] shift can easily [justify] the short-term cost.',
          vi: 'Điểm [trọng yếu] nhất khi đối chiếu với [chuẩn ngành] là một thay đổi [thực tế] hoàn toàn [giải trình] được chi phí ngắn hạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'salient /ˈseɪl.jənt/ · pragmatic /præɡˈmæt̬.ɪk/',
          ipa: '/ˈseɪl.jənt · præɡˈmæt̬.ɪk/',
          tip: {
            vi: 'Đọc "salient" gọn 2 âm tiết SAYL-yuhnt; nhấn âm MAT trong "pragmatic".',
            en: 'Keep "salient" to two crisp syllables (SAYL-yuhnt) and stress MAT in "pragmatic".',
          },
          example: 'benchmark · salient · pragmatic · justify',
        },
      ],
      audioLines: [
        'In fast-paced case Q&A, rambling signals uncertainty.',
        'Lead immediately with the most salient fact relative to your industry benchmark.',
        'Frame your choice as pragmatic rather than ideal on paper.',
        'Then tie expected cash or margin gains directly to justify the move.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong giới hạn 8 giây/câu và thu âm lượt trả lời mượt nhất.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds each and record your cleanest take.',
        },
      ],
      voicePromptEn: 'Against industry benchmarks, the most salient reason to pivot is that margin gains justify the pragmatic cost.',
      voicePromptVi: 'So với chuẩn ngành, lý do trọng yếu nhất để xoay trục là mức cải thiện biên lợi nhuận giải trình được chi phí thực tế bỏ ra.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp Hội đồng Quản trị bảo vệ phương án thâm nhập thị trường châu Âu!',
        en: 'Day 7: Boardroom Role-Play defending a European market entry case!',
      },
      speedDrill: [
        {
          id: 'w397-sd1',
          promptEn: 'Revenue rose 15%, yet cash reserves fell sharply. Give a one-sentence diagnosis.',
          promptVi: 'Doanh thu tăng 15% nhưng tiền mặt giảm mạnh. Chẩn đoán nhanh trong 1 câu.',
          sampleAnswerEn: 'High overhead and slow-moving inventory are tying up cash, creating a classic liquidity crunch.',
          sampleAnswerVi: 'Chi phí cố định cao và tồn kho chậm luân chuyển đang giam tiền mặt, tạo ra cơn khát thanh khoản điển hình.',
          targetSeconds: 8,
        },
        {
          id: 'w397-sd2',
          promptEn: 'A director insists on entering Germany wholly owned tomorrow despite strict rules. Push back pragmatically.',
          promptVi: 'Một giám đốc đòi tự mở công ty 100% vốn tại Đức ngay ngày mai bất chấp quy định ngặt nghèo. Phản biện thực tế.',
          sampleAnswerEn: 'A joint venture is far more pragmatic—it helps us localize fast and clear regulatory hurdles without burning capital.',
          sampleAnswerVi: 'Lập liên doanh thực tế hơn nhiều—nó giúp ta bản địa hóa nhanh và vượt rào cản pháp lý mà không đốt vốn.',
          targetSeconds: 8,
        },
        {
          id: 'w397-sd3',
          promptEn: 'Why add a backup supplier if it raises unit cost by three percent?',
          promptVi: 'Vì sao phải thêm nhà cung cấp dự phòng nếu giá đơn vị tăng thêm 3%?',
          sampleAnswerEn: 'Removing single-source dependency justifies a small cost trade-off to protect long-term supply resilience.',
          sampleAnswerVi: 'Xóa bỏ phụ thuộc đơn nguồn hoàn toàn xứng đáng với mức đánh đổi chi phí nhỏ nhằm bảo vệ sức chống chịu dài hạn.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week397-boardroom-market-entry-roleplay',
      title: {
        vi: 'Nhập vai: Họp Hội đồng Quản trị bảo vệ Case Study thị trường châu Âu',
        en: 'Role-Play: Boardroom Case Briefing on European Entry',
      },
      subtitle: {
        vi: 'stakeholder, alignment, mandate, phased rollout',
        en: '6-turn strategic case defense with CFO Elena',
      },
      goal: {
        vi: 'Vận dụng trọn bộ từ vựng Tuần 397 để trình bày, phản biện và đạt đồng thuận về lộ trình mở rộng quốc tế từng giai đoạn.',
        en: 'Synthesize Week 397 vocabulary to defend a phased international expansion plan before skeptical board stakeholders.',
      },
      intro: {
        vi: 'Bạn là Chiến lược gia trưởng đang báo cáo trước CFO Elena về kế hoạch mở rộng sang thị trường Đức và Ba Lan sau khi thị trường nội địa bão hòa. Hãy bảo vệ lộ trình từng bước (phased rollout) thật bản lĩnh!',
        en: 'You are Lead Strategy Advisor briefing CFO Elena on entering Germany and Poland amid domestic saturation. Defend a disciplined phased rollout under board scrutiny!',
      },
      vocab: [
        {
          en: 'stakeholder',
          ipa: '/ˈsteɪkˌhoʊl.dɚ/',
          vi: 'bên liên quan (nhà đầu tư, nhân sự chủ chốt, đối tác có quyền lợi gắn với quyết định)',
          example: 'Securing early stakeholder buy-in prevented last-minute resistance from regional sales leads.',
          exampleVi: 'Có được sự ủng hộ sớm từ các bên liên quan giúp tránh phản ứng ngược vào phút chót từ các trưởng vùng.',
        },
        {
          en: 'alignment',
          ipa: '/əˈlaɪn.mənt/',
          vi: 'sự thống nhất, đồng bộ về mục tiêu và ưu tiên giữa các bộ phận',
          example: 'Without financial alignment between product and supply chain, expansion targets stay unrealistic.',
          exampleVi: 'Thiếu sự thống nhất tài chính giữa khối sản phẩm và chuỗi cung ứng, mục tiêu mở rộng sẽ thiếu thực tế.',
        },
        {
          en: 'mandate',
          ipa: '/ˈmæn.deɪt/',
          vi: 'thẩm quyền / nhiệm vụ chính thức được giao phó',
          example: 'The restructuring committee received a clear mandate to restore positive free cash flow.',
          exampleVi: 'Ủy ban tái cấu trúc nhận nhiệm vụ rõ ràng là khôi phục dòng tiền tự do dương.',
        },
        {
          en: 'phased rollout',
          ipa: '/feɪzd ˈroʊl.aʊt/',
          vi: 'triển khai cuốn chiếu theo từng giai đoạn có kiểm soát',
          example: 'A phased rollout lets us validate local unit economics before committing full warehouse capex.',
          exampleVi: 'Triển khai theo từng giai đoạn giúp kiểm chứng hiệu quả đơn vị tại chỗ trước khi rót toàn bộ vốn kho bãi.',
        },
      ],
      patterns: [
        {
          en: 'To maintain [alignment] across key [stakeholders], our [mandate] favors a [phased rollout] rather than an all-at-once launch.',
          vi: 'Để giữ [sự thống nhất] giữa các [bên liên quan] chủ chốt, [nhiệm vụ] của ta ưu tiên [triển khai theo giai đoạn] thay vì tung ra ồ ạt.',
        },
      ],
      pronunciation: [
        {
          sound: 'stakeholder /ˈsteɪkˌhoʊl.dɚ/ · alignment /əˈlaɪn.mənt/',
          ipa: '/ˈsteɪkˌhoʊl.dɚ · əˈlaɪn.mənt/',
          tip: {
            vi: 'Nhấn âm 1 STAKE trong "stakeholder" và giữ âm /g/ câm trong "alignment": uh-LINE-muhnt.',
            en: 'Stress STAKE in "stakeholder" and keep the "g" silent in "alignment": uh-LINE-muhnt.',
          },
          example: 'stakeholder · alignment · mandate · phased rollout',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Domestic market saturation is undeniable, yet why shouldn’t we launch across five European hubs simultaneously?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Running five hubs at once would inflate fixed overhead and risk a severe liquidity crunch.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'Fair concern—so what makes a joint venture in Germany more viable than going wholly owned?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'It helps us clear local regulatory hurdles quickly and mitigate upfront capital exposure.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Elena',
          text: 'And what is our contingency if cross-border freight costs spike again next winter?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We have qualified dual regional suppliers to eliminate single-source dependency and protect a disciplined phased rollout.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt đối thoại Hội đồng Quản trị cùng CFO Elena và tự thu âm phần kết luận chiến lược 1 phút.',
          en: 'Complete all 6 boardroom turns with CFO Elena and record a 1-minute final strategic wrap-up.',
        },
      ],
      voicePromptEn: 'With full stakeholder alignment, a phased rollout through a joint venture mitigates overhead and liquidity risk.',
      voicePromptVi: 'Với sự thống nhất từ các bên liên quan, triển khai theo giai đoạn qua liên doanh giúp giảm thiểu chi phí cố định và rủi ro thanh khoản.',
      nextDayTeaser: {
        vi: 'Tuần 398: Phân tích Case Study sản phẩm & tăng trưởng (2)!',
        en: 'Week 398: Product & Growth Case Study Analysis (2)!',
      },
      rolePlay: {
        scenario: {
          vi: 'Họp Hội đồng Quản trị cùng CFO Elena: bảo vệ chiến lược thâm nhập thị trường châu Âu theo từng giai đoạn.',
          en: 'Boardroom strategy review with CFO Elena: defend a phased European expansion plan.',
        },
        partnerName: 'Elena (CFO)',
        learnerRole: 'Chiến lược gia trưởng (Lead Strategy Advisor)',
        lines: [
          {
            speaker: 'partner',
            en: 'We all see domestic market saturation catching up with us, but why recommend only one pilot region instead of five?',
            vi: 'Chúng ta đều thấy thị trường nội địa đang bão hòa, nhưng vì sao chỉ đề xuất thí điểm một khu vực thay vì năm khu vực?',
          },
          {
            speaker: 'learner',
            en: 'Opening five regions at once would bloat fixed overhead and trigger a liquidity crunch before unit economics stabilize.',
            vi: 'Mở năm khu vực cùng lúc sẽ làm phình chi phí cố định và gây cơn khát thanh khoản trước khi hiệu quả đơn vị ổn định.',
            hint: {
              vi: 'Dùng "overhead" và "liquidity crunch".',
              en: 'Use "overhead" and "liquidity crunch".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good discipline. Still, why share control in a joint venture rather than operating a wholly owned subsidiary?',
            vi: 'Kỷ luật tài chính tốt đấy. Nhưng sao phải chia quyền kiểm soát qua liên doanh thay vì lập công ty con 100% vốn?',
          },
          {
            speaker: 'learner',
            en: 'A local partner lets us localize compliance faster, clear regulatory hurdles, and mitigate early execution risk.',
            vi: 'Đối tác địa phương giúp ta bản địa hóa quy trình tuân thủ nhanh hơn, vượt rào cản pháp lý và giảm thiểu rủi ro triển khai sớm.',
            hint: {
              vi: 'Dùng "localize", "regulatory hurdles" và "mitigate".',
              en: 'Use "localize", "regulatory hurdles", and "mitigate".',
            },
          },
          {
            speaker: 'partner',
            en: 'And how do we justify the extra three percent buffer cost for dual sourcing in our supply chain?',
            vi: 'Còn làm sao giải trình mức chi phí đệm tăng thêm 3% cho việc dùng hai nguồn cung trong chuỗi cung ứng?',
          },
          {
            speaker: 'learner',
            en: 'Eliminating single-source dependency is a pragmatic trade-off that safeguards resilience and keeps stakeholder alignment behind our phased rollout.',
            vi: 'Xóa bỏ phụ thuộc đơn nguồn là sự đánh đổi thực tế giúp bảo vệ sức chống chịu và giữ sự đồng thuận của các bên cho lộ trình cuốn chiếu.',
            hint: {
              vi: 'Dùng "single-source dependency", "pragmatic trade-off", "resilience" và "phased rollout".',
              en: 'Use "single-source dependency", "pragmatic trade-off", "resilience", and "phased rollout".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_398 = buildWeekLessons({
  weekNumber: 398,
  level: 'Level B2→C1',
  weekTitleVi: 'Phân tích Case Study sản phẩm & tăng trưởng (2)',
  weekTitleEn: 'Product & Growth Case Study Analysis (2)',
  days: [
    {
      dayNumber: 1,
      slug: 'product-market-fit-retention-diagnostics',
      title: {
        vi: 'Chẩn đoán Product-Market Fit & Độ giữ chân người dùng',
        en: 'Product-Market Fit & Retention Diagnostics',
      },
      subtitle: {
        vi: 'churn, stickiness, value proposition, friction',
        en: 'Spot why signups surge while active retention collapses',
      },
      goal: {
        vi: 'Phân tích nguyên nhân người dùng rời bỏ sản phẩm (churn) dựa trên độ dính (stickiness), tuyên bố giá trị và điểm ma sát (friction).',
        en: 'Diagnose user churn by evaluating product stickiness, value proposition clarity, and onboarding friction.',
      },
      intro: {
        vi: 'Trong Case Study sản phẩm, tăng trưởng lượt tải không đồng nghĩa với thành công nếu người dùng rời đi sau tuần đầu tiên ("leaky bucket"). Hôm nay bạn học ngôn ngữ C1 để mổ xẻ tỷ lệ rời bỏ (churn) và điểm ma sát trải nghiệm (friction).',
        en: 'In product cases, surging downloads mean little if users vanish after week one. Today you master C1 product diagnostics around churn, stickiness, value propositions, and UX friction.',
      },
      vocab: [
        {
          en: 'churn',
          ipa: '/tʃɝːn/',
          vi: 'tỷ lệ người dùng ngừng sử dụng hoặc hủy gia hạn dịch vụ',
          example: 'Monthly churn climbed to nine percent right after we removed the guided setup checklist.',
          exampleVi: 'Tỷ lệ rời bỏ hàng tháng tăng lên chín phần trăm ngay sau khi ta bỏ danh sách hướng dẫn cài đặt ban đầu.',
        },
        {
          en: 'stickiness',
          ipa: '/ˈstɪk.i.nəs/',
          vi: 'độ gắn bó / mức độ khiến người dùng quay lại sử dụng thường xuyên',
          example: 'Collaborative templates noticeably improved stickiness among remote design teams.',
          exampleVi: 'Các mẫu thiết kế cộng tác đã cải thiện rõ rệt độ gắn bó của các nhóm thiết kế từ xa.',
        },
        {
          en: 'value proposition',
          ipa: '/ˈvæl.juː ˌprɑː.pəˈzɪʃ.ən/',
          vi: 'tuyên bố giá trị cốt lõi (lợi ích khác biệt thuyết phục khách hàng chọn sản phẩm)',
          example: 'First-time visitors struggled to grasp our value proposition within the first ten seconds.',
          exampleVi: 'Người truy cập lần đầu gặp khó khăn khi nắm bắt giá trị cốt lõi của sản phẩm trong mười giây đầu tiên.',
        },
        {
          en: 'friction',
          ipa: '/ˈfrɪk.ʃən/',
          vi: 'ma sát trải nghiệm (rào cản gây chậm hoặc khó chịu trong luồng thao tác)',
          example: 'Requiring credit-card details upfront added unnecessary friction to trial signups.',
          exampleVi: 'Yêu cầu nhập thẻ tín dụng ngay từ đầu tạo ra ma sát không cần thiết cho người đăng ký dùng thử.',
        },
      ],
      patterns: [
        {
          en: 'High early [churn] rarely stems from weak marketing; it signals either onboarding [friction] or an unclear [value proposition].',
          vi: '[Tỷ lệ rời bỏ] sớm cao hiếm khi do marketing yếu; nó báo hiệu [ma sát] khi nhập cuộc hoặc [tuyên bố giá trị] chưa rõ.',
        },
      ],
      pronunciation: [
        {
          sound: 'churn /tʃɝːn/ · proposition /ˌprɑː.pəˈzɪʃ.ən/',
          ipa: '/tʃɝːn · ˌprɑː.pəˈzɪʃ.ən/',
          tip: {
            vi: 'Bật âm /tʃ/ rõ ở đầu "churn" và nhấn âm ZISH trong "proposition".',
            en: 'Start "churn" with a crisp /tʃ/ and stress ZISH in "proposition".',
          },
          example: 'churn · stickiness · value proposition · friction',
        },
      ],
      audioLines: [
        'Pouring ad spend into a product with high day-seven churn is like filling a leaking bucket.',
        'When users abandon an app before experiencing its core benefit, hidden friction is usually to blame.',
        'True stickiness emerges only when your value proposition solves a recurring workflow pain effortlessly.',
        'Before scaling acquisition, product teams must fix activation friction and verify organic retention.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và mô tả miệng 1 điểm ma sát (friction) có thể làm giảm độ gắn bó (stickiness) ở bước đăng ký.',
          en: 'Listen and describe aloud one onboarding friction point that damages early product stickiness.',
        },
      ],
      voicePromptEn: 'Removing sign-up friction clarified our value proposition, boosted stickiness, and cut early churn in half.',
      voicePromptVi: 'Loại bỏ ma sát lúc đăng ký giúp làm rõ giá trị cốt lõi, tăng độ gắn bó và giảm một nửa tỷ lệ rời bỏ sớm.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe phân tích phễu tăng trưởng, nhóm người dùng (Cohort) & chỉ số ảo!',
        en: 'Day 2: Funnel metrics, cohort analysis & spotting vanity numbers!',
      },
    },
    {
      dayNumber: 2,
      slug: 'funnel-metrics-cohort-vanity-numbers',
      title: {
        vi: 'Phân tích Cohort, Phễu tăng trưởng & Bóc trần chỉ số ảo',
        en: 'Funnel Metrics, Cohort Analysis & Vanity Numbers',
      },
      subtitle: {
        vi: 'cohort, vanity metric, acquisition cost, lifetime value',
        en: 'Separate real unit-economic health from flattering headline stats',
      },
      goal: {
        vi: 'Nghe hiểu báo cáo tăng trưởng sản phẩm và phân biệt được chỉ số ảo (vanity metric) với tỷ lệ LTV/CAC lành mạnh theo từng cohort.',
        en: 'Listen to growth diagnostics and separate misleading vanity metrics from sustainable cohort LTV-to-CAC ratios.',
      },
      intro: {
        vi: 'Các nhà sáng lập rất dễ say mê tổng lượt đăng ký tích lũy—nhưng nhà đầu tư C1 gọi đó là chỉ số ảo (vanity metric). Muốn biết sản phẩm có tăng trưởng khỏe mạnh không, phải soi từng nhóm người dùng theo thời điểm gia nhập (cohort) và đối chiếu chi phí thu hút với giá trị vòng đời.',
        en: 'Cumulative signups look flattering on slides, yet seasoned analysts dismiss them as vanity metrics. Real growth health appears when you track retention by cohort and compare acquisition cost against lifetime value.',
      },
      vocab: [
        {
          en: 'cohort',
          ipa: '/ˈkoʊ.hɔːrt/',
          vi: 'nhóm người dùng cùng gia nhập hoặc cùng hành động trong một khoảng thời gian',
          example: 'The March cohort retained twice as well after we redesigned the in-app tutorial.',
          exampleVi: 'Nhóm người dùng tháng Ba có tỷ lệ ở lại cao gấp đôi sau khi ta thiết kế lại phần hướng dẫn trong ứng dụng.',
        },
        {
          en: 'vanity metric',
          ipa: '/ˈvæn.ə.t̬i ˈmet.rɪk/',
          vi: 'chỉ số ảo / chỉ số bề nổi trông đẹp mắt nhưng không phản ánh giá trị kinh doanh thật',
          example: 'Total app downloads is a classic vanity metric if daily active usage stays flat.',
          exampleVi: 'Tổng lượt tải ứng dụng là chỉ số ảo kinh điển nếu lượng dùng hàng ngày vẫn đi ngang.',
        },
        {
          en: 'acquisition cost',
          ipa: '/ˌæk.wəˈzɪʃ.ən kɑːst/',
          vi: 'chi phí thu hút một khách hàng mới (CAC)',
          example: 'Rising paid-search bids pushed customer acquisition cost above sustainable payback thresholds.',
          exampleVi: 'Giá đấu thầu quảng cáo tìm kiếm tăng đã đẩy chi phí thu hút khách hàng vượt ngưỡng hoàn vốn bền vững.',
        },
        {
          en: 'lifetime value',
          ipa: '/ˈlaɪf.taɪm ˈvæl.juː/',
          vi: 'giá trị vòng đời khách hàng (LTV — tổng doanh thu ròng kỳ vọng từ một khách)',
          example: 'Upselling annual workspace seats doubled average customer lifetime value within six months.',
          exampleVi: 'Bán nâng cấp gói năm cho nhóm làm việc đã giúp giá trị vòng đời khách hàng tăng gấp đôi sau sáu tháng.',
        },
      ],
      patterns: [
        {
          en: 'Ignore [vanity metrics] like raw downloads; track each [cohort] to ensure [lifetime value] comfortably exceeds [acquisition cost].',
          vi: 'Hãy bỏ qua các [chỉ số ảo] như tổng lượt tải; hãy theo dõi từng [nhóm cohort] để đảm bảo [giá trị vòng đời] vượt xa [chi phí thu hút].',
        },
      ],
      pronunciation: [
        {
          sound: 'cohort /ˈkoʊ.hɔːrt/ · acquisition /ˌæk.wəˈzɪʃ.ən/',
          ipa: '/ˈkoʊ.hɔːrt · ˌæk.wəˈzɪʃ.ən/',
          tip: {
            vi: 'Nhấn âm CO trong "cohort" và ZISH trong "acquisition".',
            en: 'Stress CO in "cohort" and ZISH in "acquisition".',
          },
          example: 'cohort · vanity metric · acquisition cost · lifetime value',
        },
      ],
      audioLines: [
        'At first glance, TaskFlow’s investor deck looked impressive with two million cumulative downloads.',
        'Yet dissecting monthly cohorts revealed that paid users were churning out before month four.',
        'Because customer acquisition cost kept climbing on social ads, lifetime value barely broke even.',
        'Unless retention improves, total downloads remain a textbook vanity metric hiding fragile economics.',
      ],
      missionSteps: [
        {
          vi: 'Nghe phân tích số liệu của TaskFlow, làm 3 câu trắc nghiệm và nói lại lý do tổng lượt tải không cứu được mô hình.',
          en: 'Listen to the TaskFlow breakdown, answer all 3 quiz items, and explain why downloads could not save the model.',
        },
      ],
      voicePromptEn: 'Total downloads proved a vanity metric once cohort analysis showed acquisition cost outpacing lifetime value.',
      voicePromptVi: 'Tổng lượt tải hóa ra chỉ là chỉ số ảo khi phân tích cohort cho thấy chi phí thu hút vượt qua giá trị vòng đời.',
      nextDayTeaser: {
        vi: 'Ngày 3: Chiến lược định giá, phân tầng & độ co giãn cầu (Pricing Elasticity)!',
        en: 'Day 3: Monetization models, tiering & pricing elasticity!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe phân tích tăng trưởng của TaskFlow và chọn đáp án đúng nhất.',
          en: 'Listen to the TaskFlow growth review and select the best answer.',
        },
        items: [
          {
            id: 'w398-d2-q1',
            audioText: 'Yet dissecting monthly cohorts revealed that paid users were churning out before month four.',
            question: {
              vi: 'Phân tích theo nhóm cohort đã phát hiện vấn đề gì tại TaskFlow?',
              en: 'What problem did monthly cohort analysis uncover at TaskFlow?',
            },
            options: [
              'Organic users refused to download the mobile app',
              'Paying customers were leaving before completing their fourth month',
              'Enterprise clients demanded lifetime discounts immediately',
              'Server costs dropped sharply after month four',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Phân tích cohort cho thấy người dùng trả phí rời bỏ dịch vụ trước tháng thứ tư.',
              en: 'Cohort analysis showed paid subscribers were churning out before month four.',
            },
          },
          {
            id: 'w398-d2-q2',
            audioText: 'Because customer acquisition cost kept climbing on social ads, lifetime value barely broke even.',
            question: {
              vi: 'Mối tương quan giữa chi phí thu hút (CAC) và giá trị vòng đời (LTV) đang ở trạng thái nào?',
              en: 'How does acquisition cost compare with lifetime value in the report?',
            },
            options: [
              'Lifetime value is three times higher than acquisition cost',
              'Acquisition cost dropped to near zero thanks to social ads',
              'Rising acquisition costs left lifetime value barely breaking even',
              'Both acquisition cost and lifetime value doubled every quarter',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Chi phí quảng cáo tăng khiến chi phí thu hút leo thang, làm giá trị vòng đời chỉ vừa đủ hòa vốn.',
              en: 'Climbing social-ad acquisition costs meant customer lifetime value barely broke even.',
            },
          },
          {
            id: 'w398-d2-q3',
            audioText: 'Unless retention improves, total downloads remain a textbook vanity metric hiding fragile economics.',
            question: {
              vi: 'Vì sao người nói gọi tổng lượt tải là "vanity metric"?',
              en: 'Why does the speaker call total downloads a vanity metric?',
            },
            options: [
              'Because downloads measure server speed rather than user count',
              'Because impressive download totals mask weak retention and unit economics',
              'Because competitors fabricated their own download numbers',
              'Because downloads only apply to desktop software',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Con số lượt tải đẹp mắt đang che giấu tỷ lệ giữ chân yếu và hiệu quả kinh tế đơn vị mong manh.',
              en: 'Flattering download totals mask weak retention and fragile unit economics.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'monetization-models-pricing-elasticity',
      title: {
        vi: 'Mô hình kiếm tiền, Phân tầng gói & Độ nhạy cảm giá',
        en: 'Monetization Models & Pricing Elasticity',
      },
      subtitle: {
        vi: 'freemium, tiering, willingness to pay, monetize',
        en: 'Design upgrade triggers without alienating core users',
      },
      goal: {
        vi: 'Đánh giá thời điểm mô hình freemium phát huy hiệu quả và cách thiết kế các tầng giá (tiering) sát với mức sẵn sàng chi trả.',
        en: 'Evaluate when freemium works and how smart tiering captures true willingness to pay.',
      },
      intro: {
        vi: 'Rất nhiều sản phẩm có hàng triệu người dùng miễn phí nhưng không thể chuyển hóa thành doanh thu (monetize). Trong case study tăng trưởng, bạn phải biết đặt ranh giới các tầng gói (tiering) đúng vào tính năng mà khách hàng sẵn sàng chi trả (willingness to pay).',
        en: 'Countless popular apps attract free users yet fail to monetize effectively. Growth cases test whether you can align pricing tiering with genuine willingness to pay.',
      },
      vocab: [
        {
          en: 'freemium',
          ipa: '/ˈfriː.mi.əm/',
          vi: 'mô hình miễn phí tính năng cơ bản và thu phí ở tính năng nâng cao',
          example: 'A generous freemium tier fuels word-of-mouth only if support costs per free user stay tiny.',
          exampleVi: 'Gói freemium hào phóng chỉ nuôi tốt hiệu ứng truyền miệng nếu chi phí hỗ trợ mỗi người dùng miễn phí cực thấp.',
        },
        {
          en: 'tiering',
          ipa: '/ˈtɪr.ɪŋ/',
          vi: 'cơ cấu phân tầng gói dịch vụ và mức giá',
          example: 'Restructuring subscription tiering around team seats unlocked higher average revenue per account.',
          exampleVi: 'Cơ cấu lại các tầng gói thuê bao theo số lượng ghế thành viên đã mở khóa doanh thu trung bình cao hơn mỗi tài khoản.',
        },
        {
          en: 'willingness to pay',
          ipa: '/ˈwɪl.ɪŋ.nəs tə peɪ/',
          vi: 'mức sẵn sàng chi trả của khách hàng cho một giá trị cụ thể',
          example: 'User interviews showed far stronger willingness to pay for compliance exports than cosmetic themes.',
          exampleVi: 'Phỏng vấn người dùng cho thấy mức sẵn sàng chi trả cho tính năng xuất báo cáo tuân thủ cao hơn hẳn giao diện trang trí.',
        },
        {
          en: 'monetize',
          ipa: '/ˈmɑː.nə.taɪz/',
          vi: 'chuyển hóa lưu lượng hoặc tính năng thành doanh thu thực tế',
          example: 'Rather than stuffing banners everywhere, the newsletter chose to monetize via niche job boards.',
          exampleVi: 'Thay vì nhồi nhét quảng cáo khắp nơi, bản tin chọn cách tạo doanh thu qua bảng tuyển dụng chuyên ngành.',
        },
      ],
      patterns: [
        {
          en: 'To [monetize] a [freemium] base effectively, gate features inside your [tiering] that reflect real [willingness to pay].',
          vi: 'Để [tạo doanh thu] hiệu quả từ tệp [freemium], hãy đặt các tính năng vào cơ cấu [phân tầng] phản ánh đúng [mức sẵn sàng chi trả].',
        },
      ],
      pronunciation: [
        {
          sound: 'freemium /ˈfriː.mi.əm/ · monetize /ˈmɑː.nə.taɪz/',
          ipa: '/ˈfriː.mi.əm · ˈmɑː.nə.taɪz/',
          tip: {
            vi: 'Nhấn âm đầu FREE trong "freemium" và MON trong "monetize".',
            en: 'Stress FREE in "freemium" and MON in "monetize".',
          },
          example: 'freemium · tiering · willingness to pay · monetize',
        },
      ],
      audioLines: [
        'Freemium is a distribution strategy, not a business model by itself.',
        'If your free plan already solves ninety-five percent of a user’s problem, nobody upgrades.',
        'Effective tiering anchors each upgrade around measurable business value and proven willingness to pay.',
        'When free users organically invite paying teammates, you can monetize growth without heavy ad spend.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và phân tích 1 lỗi sai phổ biến khi thiết kế gói freemium.',
          en: 'Listen and explain one common pitfall when designing a freemium upgrade path.',
        },
      ],
      voicePromptEn: 'Smart tiering lets a freemium product monetize features backed by clear enterprise willingness to pay.',
      voicePromptVi: 'Phân tầng thông minh giúp sản phẩm freemium tạo doanh thu từ những tính năng có mức sẵn sàng chi trả rõ rệt của doanh nghiệp.',
      nextDayTeaser: {
        vi: 'Ngày 4: Thử nghiệm A/B, biến gây nhiễu & tính chặt chẽ thống kê!',
        en: 'Day 4: Experimentation, A/B testing & statistical rigor!',
      },
    },
    {
      dayNumber: 4,
      slug: 'experimentation-ab-testing-statistical-rigor',
      title: {
        vi: 'Thử nghiệm A/B & Kỷ luật khoa học dữ liệu trong tăng trưởng',
        en: 'Experimentation, A/B Testing & Statistical Rigor',
      },
      subtitle: {
        vi: 'statistical significance, confounding variable, hypothesis, iterate',
        en: 'Avoid false positives when shipping growth experiments',
      },
      goal: {
        vi: 'Giải thích lý do không được kết luận vội vàng một thử nghiệm A/B khi chưa đủ ý nghĩa thống kê hoặc còn biến gây nhiễu.',
        en: 'Critique flawed product experiments by identifying low statistical significance and confounding variables.',
      },
      intro: {
        vi: 'Nhóm tăng trưởng nào cũng thích khoe kết quả A/B test thắng đậm sau hai ngày—nhưng người thẩm định C1 biết dừng lại kiểm tra: giả thuyết (hypothesis) có rõ không, mẫu đủ ý nghĩa thống kê (statistical significance) chưa, hay có biến gây nhiễu (confounding variable) nào xen vào?',
        en: 'Growth teams love declaring A/B winners after two days, yet rigorous analysts pause to audit the hypothesis, statistical significance, and any confounding variables.',
      },
      vocab: [
        {
          en: 'statistical significance',
          ipa: '/stəˈtɪs.tɪ.kəl sɪɡˈnɪf.ɪ.kəns/',
          vi: 'ý nghĩa thống kê (mức độ chắc chắn rằng kết quả không phải do ngẫu nhiên)',
          example: 'Calling a winner after forty clicks fails to meet basic statistical significance.',
          exampleVi: 'Tuyên bố phương án thắng cuộc chỉ sau bốn mươi lượt nhấp không đạt ngưỡng ý nghĩa thống kê cơ bản.',
        },
        {
          en: 'confounding variable',
          ipa: '/kənˈfaʊn.dɪŋ ˈver.i.ə.bəl/',
          vi: 'biến gây nhiễu (yếu tố bên ngoài làm sai lệch kết quả thử nghiệm)',
          example: 'A holiday flash sale acted as a confounding variable during the checkout redesign test.',
          exampleVi: 'Chương trình giảm giá chớp nhoáng dịp lễ đã trở thành biến gây nhiễu trong đợt thử nghiệm thiết kế lại giỏ hàng.',
        },
        {
          en: 'hypothesis',
          ipa: '/haɪˈpɑː.θə.sɪs/',
          vi: 'giả thuyết kiểm chứng có cơ sở trước khi chạy thử nghiệm',
          example: 'Every growth sprint begins with a falsifiable hypothesis tied to a single metric.',
          exampleVi: 'Mỗi chu kỳ tăng trưởng đều bắt đầu bằng một giả thuyết có thể kiểm chứng gắn với một chỉ số duy nhất.',
        },
        {
          en: 'iterate',
          ipa: '/ˈɪt̬.ə.reɪt/',
          vi: 'cải tiến lặp lại qua nhiều vòng thử nghiệm và phản hồi',
          example: 'Even a failed experiment gives clean data that helps the team iterate faster next week.',
          exampleVi: 'Ngay cả một thử nghiệm thất bại cũng cung cấp dữ liệu sạch giúp đội ngũ cải tiến lặp nhanh hơn vào tuần sau.',
        },
      ],
      patterns: [
        {
          en: 'Before we [iterate] on that [hypothesis], confirm the lift reached [statistical significance] with no [confounding variable].',
          vi: 'Trước khi [cải tiến lặp] theo [giả thuyết] đó, hãy xác nhận mức tăng đã đạt [ý nghĩa thống kê] và không có [biến gây nhiễu].',
        },
      ],
      pronunciation: [
        {
          sound: 'hypothesis /haɪˈpɑː.θə.sɪs/ · iterate /ˈɪt̬.ə.reɪt/',
          ipa: '/haɪˈpɑː.θə.sɪs · ˈɪt̬.ə.reɪt/',
          tip: {
            vi: 'Nhấn âm POTH trong "hypothesis" và âm đầu IT trong "iterate" (IT-uh-rayt).',
            en: 'Stress POTH in "hypothesis" and IT in "iterate" (IT-uh-rayt).',
          },
          example: 'statistical significance · confounding variable · hypothesis · iterate',
        },
      ],
      audioLines: [
        'Shipping changes without a clear hypothesis turns product development into guesswork.',
        'Whenever an experiment stops early, random noise masquerades as statistical significance.',
        'Worse still, launching a pricing promo mid-test introduces a confounding variable that ruins attribution.',
        'Disciplined teams document inconclusive tests openly so everyone can iterate on real evidence.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và nêu 1 tình huống có thể tạo ra biến gây nhiễu (confounding variable) khi chạy A/B test.',
          en: 'Listen and name one real-world factor that could act as a confounding variable in an A/B test.',
        },
      ],
      voicePromptEn: 'Until an experiment reaches statistical significance free of confounding variables, we cannot validate the hypothesis.',
      voicePromptVi: 'Chừng nào thử nghiệm chưa đạt ý nghĩa thống kê và loại trừ biến gây nhiễu, ta chưa thể xác nhận giả thuyết.',
      nextDayTeaser: {
        vi: 'Ngày 5: Vòng lặp tăng trưởng bền vững & Hiệu ứng mạng lưới!',
        en: 'Day 5: Sustainable growth loops & defensible network effects!',
      },
    },
    {
      dayNumber: 5,
      slug: 'sustainable-growth-loops-network-effects',
      title: {
        vi: 'Vòng lặp tăng trưởng bền vững & Hiệu ứng mạng lưới',
        en: 'Sustainable Growth Loops & Network Effects',
      },
      subtitle: {
        vi: 'network effect, viral loop, defensibility, compound',
        en: 'Explain how compounding loops replace linear ad spend',
      },
      goal: {
        vi: 'Trình bày mạch lạc cơ chế giúp sản phẩm tạo hào lũy bảo vệ (defensibility) nhờ hiệu ứng mạng lưới và vòng lặp tự nhân rộng.',
        en: 'Explain how network effects and self-reinforcing viral loops build compounding defensibility.',
      },
      intro: {
        vi: 'Quảng cáo trả tiền giống như đổ xăng liên tục—ngừng trả tiền là xe dừng. Trong các case study tăng trưởng xuất sắc, sản phẩm tự tạo được vòng lặp lan tỏa (viral loop) và hiệu ứng mạng lưới (network effect) để giá trị cộng dồn (compound) theo thời gian.',
        en: 'Paid ads operate like fuel—stop paying and growth stalls. Great product cases examine how viral loops and network effects compound organically into lasting defensibility.',
      },
      vocab: [
        {
          en: 'network effect',
          ipa: '/ˈnet.wɝːk ɪˈfekt/',
          vi: 'hiệu ứng mạng lưới (sản phẩm càng hữu ích hơn khi càng có thêm người dùng)',
          example: 'Two-sided marketplaces enjoy a powerful network effect once supplier density crosses a local threshold.',
          exampleVi: 'Các sàn giao dịch hai chiều sở hữu hiệu ứng mạng lưới mạnh mẽ khi mật độ nhà cung cấp vượt ngưỡng địa phương.',
        },
        {
          en: 'viral loop',
          ipa: '/ˈvaɪ.rəl luːp/',
          vi: 'vòng lặp lan truyền (hành động dùng sản phẩm tự nhiên kéo thêm người dùng mới)',
          example: 'Sharing live meeting notes with external clients created a natural B2B viral loop.',
          exampleVi: 'Việc chia sẻ ghi chú cuộc họp trực tiếp cho khách hàng ngoài công ty đã tạo ra vòng lặp lan truyền B2B tự nhiên.',
        },
        {
          en: 'defensibility',
          ipa: '/dɪˌfen.səˈbɪl.ə.t̬i/',
          vi: 'khả năng phòng thủ / lợi thế cạnh tranh bền vững khó sao chép',
          example: 'Proprietary workflow data gives the platform far stronger defensibility than UI polish alone.',
          exampleVi: 'Dữ liệu quy trình độc quyền mang lại cho nền tảng khả năng phòng thủ vững chắc hơn nhiều so với giao diện đẹp đơn thuần.',
        },
        {
          en: 'compound',
          ipa: '/ˈkɑːm.paʊnd/',
          vi: 'tăng trưởng cộng dồn theo cấp số nhân (hoặc làm phức tạp thêm)',
          example: 'User-generated templates compound organic search traffic year after year.',
          exampleVi: 'Các mẫu tài liệu do người dùng tạo giúp lưu lượng tìm kiếm tự nhiên cộng dồn năm này qua năm khác.',
        },
      ],
      patterns: [
        {
          en: 'When every new workspace triggers a [viral loop], [network effects] begin to [compound] and reinforce long-term [defensibility].',
          vi: 'Khi mỗi không gian làm việc mới kích hoạt một [vòng lặp lan truyền], [hiệu ứng mạng lưới] bắt đầu [cộng dồn] và củng cố [lợi thế phòng thủ] dài hạn.',
        },
      ],
      pronunciation: [
        {
          sound: 'defensibility /dɪˌfen.səˈbɪl.ə.t̬i/ · viral /ˈvaɪ.rəl/',
          ipa: '/dɪˌfen.səˈbɪl.ə.t̬i · ˈvaɪ.rəl/',
          tip: {
            vi: 'Nhấn âm BIL trong "defensibility" và đọc "viral" là VAI-ruhl.',
            en: 'Stress BIL in "defensibility" and pronounce "viral" as VAI-ruhl.',
          },
          example: 'network effect · viral loop · defensibility · compound',
        },
      ],
      audioLines: [
        'Linear funnels demand ever-higher ad budgets just to maintain flat growth.',
        'By contrast, a well-designed viral loop turns everyday product usage into organic user acquisition.',
        'Over time, data liquidity and shared workflows create a network effect that competitors cannot easily clone.',
        'Those compounding advantages form genuine strategic defensibility rather than temporary hype.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm 45 giây giải thích sự khác biệt giữa phễu quảng cáo tuyến tính và vòng lặp tăng trưởng cộng dồn.',
          en: 'Record a 45-second explanation contrasting linear paid funnels with compounding growth loops.',
        },
      ],
      voicePromptEn: 'A built-in viral loop and strong network effects compound acquisition while building lasting defensibility.',
      voicePromptVi: 'Một vòng lặp lan truyền tích hợp sẵn cùng hiệu ứng mạng lưới mạnh giúp cộng dồn người dùng và tạo lợi thế phòng thủ bền vững.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây chẩn đoán chỉ số sản phẩm & ưu tiên lộ trình!',
        en: 'Day 6: 8-second Speed Drill on product triage & growth prioritization!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week398-product-growth-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Chẩn đoán phễu sản phẩm & Ưu tiên tăng trưởng',
        en: 'Speed Drill: Product Critique & Growth Metrics',
      },
      subtitle: {
        vi: 'triage, leverage, inflection point, calibrate',
        en: 'Deliver sharp product judgment within 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh trước các câu hỏi hóc búa về phân bổ nguồn lực sản phẩm, điểm uốn tăng trưởng và kiểm chứng dữ liệu.',
        en: 'Deliver decisive answers on product triage, high-leverage fixes, and growth inflection points.',
      },
      intro: {
        vi: 'Speed Drill Tuần 398 rèn phản xạ tư duy như một Giám đốc Sản phẩm (Head of Product): phân loại khẩn cấp vấn đề (triage), tìm điểm bẩy tác động cao (leverage) và hiệu chỉnh lộ trình (calibrate).',
        en: 'Week 398 Speed Drill trains Head-of-Product reflexes: triage bottlenecks quickly, spot high-leverage moves, and calibrate growth bets under time pressure.',
      },
      vocab: [
        {
          en: 'triage',
          ipa: '/ˈtriː.ɑːʒ/',
          vi: 'phân loại mức độ khẩn cấp để xử lý vấn đề quan trọng nhất trước',
          example: 'Before planning new features, we had to triage three checkout bugs blocking payments.',
          exampleVi: 'Trước khi lên kế hoạch tính năng mới, ta phải phân loại ưu tiên xử lý ngay ba lỗi thanh toán gây nghẽn.',
        },
        {
          en: 'leverage',
          ipa: '/ˈlev.ɚ.ɪdʒ/',
          vi: 'đòn bẩy (tác động lớn thu được từ một nỗ lực tập trung đúng chỗ)',
          example: 'Improving mobile activation gave us far higher leverage than tweaking desktop footer links.',
          exampleVi: 'Cải thiện kích hoạt trên di động mang lại đòn bẩy cao hơn hẳn việc chỉnh sửa liên kết chân trang máy tính.',
        },
        {
          en: 'inflection point',
          ipa: '/ɪnˈflek.ʃən pɔɪnt/',
          vi: 'điểm uốn (bước ngoặt làm thay đổi hẳn quỹ đạo tăng trưởng)',
          example: 'Launching Slack integration marked our inflection point from solo tool to team platform.',
          exampleVi: 'Ra mắt tích hợp Slack đánh dấu điểm uốn đưa sản phẩm từ công cụ cá nhân thành nền tảng đội nhóm.',
        },
        {
          en: 'calibrate',
          ipa: '/ˈkæl.ə.breɪt/',
          vi: 'hiệu chỉnh tinh tế cho khớp với dữ liệu thực tế',
          example: 'We continuously calibrate trial length by comparing conversion across regional cohorts.',
          exampleVi: 'Chúng tôi liên tục hiệu chỉnh độ dài kỳ dùng thử bằng cách so sánh chuyển đổi giữa các nhóm khu vực.',
        },
      ],
      patterns: [
        {
          en: 'To [triage] effectively, we should [calibrate] onboarding first—that offers our highest [leverage] toward an [inflection point].',
          vi: 'Để [phân loại ưu tiên] hiệu quả, ta nên [hiệu chỉnh] bước nhập cuộc trước—đó là [đòn bẩy] cao nhất hướng tới [điểm uốn].',
        },
      ],
      pronunciation: [
        {
          sound: 'triage /ˈtriː.ɑːʒ/ · calibrate /ˈkæl.ə.breɪt/',
          ipa: '/ˈtriː.ɑːʒ · ˈkæl.ə.breɪt/',
          tip: {
            vi: 'Đọc "triage" kết thúc bằng âm /ʒ/ mềm (TREE-ahzh), nhấn âm đầu CAL trong "calibrate".',
            en: 'End "triage" with a soft /ʒ/ (TREE-ahzh) and stress CAL in "calibrate".',
          },
          example: 'triage · leverage · inflection point · calibrate',
        },
      ],
      audioLines: [
        'Great product leaders never treat every feature request as equally urgent.',
        'They triage retention leaks first because fixing churn multiplies every future marketing dollar.',
        'By focusing on high-leverage activation steps, a team can spark a genuine growth inflection point.',
        'Always calibrate pricing and experiments against cohort behavior rather than gut instinct.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill trong 8 giây/câu bằng từ khóa C1 chuẩn xác.',
          en: 'Complete all 3 Speed Drill prompts within 8 seconds using exact C1 product vocabulary.',
        },
      ],
      voicePromptEn: 'When we triage churn first, small onboarding tweaks provide huge leverage and calibrate our path to an inflection point.',
      voicePromptVi: 'Khi ưu tiên xử lý tỷ lệ rời bỏ trước, những chỉnh sửa nhỏ ở bước nhập cuộc tạo đòn bẩy lớn và hiệu chỉnh lộ trình tới điểm uốn.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai họp Chiến tranh Tăng trưởng (Growth War Room) xử lý sụt giảm kích hoạt Q3!',
        en: 'Day 7: Growth War Room Role-Play on a Q3 activation drop!',
      },
      speedDrill: [
        {
          id: 'w398-sd1',
          promptEn: 'Marketing celebrates hitting 500k downloads while day-30 retention sits at 4%. What do you tell the team?',
          promptVi: 'Đội marketing ăn mừng đạt 500 nghìn lượt tải nhưng tỷ lệ giữ chân ngày 30 chỉ còn 4%. Bạn nói gì?',
          sampleAnswerEn: 'Downloads are a vanity metric here—we must triage onboarding friction and churn before spending more on ads.',
          sampleAnswerVi: 'Lượt tải lúc này chỉ là chỉ số ảo—ta phải ưu tiên xử lý ma sát nhập cuộc và tỷ lệ rời bỏ trước khi chi thêm tiền quảng cáo.',
          targetSeconds: 8,
        },
        {
          id: 'w398-sd2',
          promptEn: 'An A/B test ran for 36 hours during Black Friday and showed +18% conversion. Should we ship it permanently?',
          promptVi: 'Một thử nghiệm A/B chạy 36 giờ đúng dịp Black Friday cho thấy tăng 18% chuyển đổi. Có nên chốt phát hành ngay không?',
          sampleAnswerEn: 'No—Black Friday is a clear confounding variable, and 36 hours lacks statistical significance.',
          sampleAnswerVi: 'Không—Black Friday là biến gây nhiễu rõ ràng, và 36 giờ chưa đủ ý nghĩa thống kê.',
          targetSeconds: 8,
        },
        {
          id: 'w398-sd3',
          promptEn: 'How can a collaborative B2B app replace expensive paid search with a compounding loop?',
          promptVi: 'Một ứng dụng cộng tác B2B có thể thay thế quảng cáo tìm kiếm đắt đỏ bằng vòng lặp cộng dồn như thế nào?',
          sampleAnswerEn: 'Build a viral loop around shared client documents so existing teams organically invite new workspaces.',
          sampleAnswerVi: 'Hãy xây vòng lặp lan truyền xoay quanh tài liệu chia sẻ cho khách hàng để các nhóm hiện tại tự nhiên kéo thêm không gian làm việc mới.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week398-growth-war-room-roleplay',
      title: {
        vi: 'Nhập vai: Phòng chiến lược tăng trưởng xử lý sụt giảm Q3',
        en: 'Role-Play: Growth War Room on Q3 Activation Drop',
      },
      subtitle: {
        vi: 'onboarding, bottleneck, roadmap, prioritize',
        en: '6-turn product review with VP of Product Marcus',
      },
      goal: {
        vi: 'Phối hợp ngôn ngữ dữ liệu sản phẩm và định giá Tuần 398 để thống nhất lộ trình ưu tiên Q4 cùng Phó chủ tịch Sản phẩm.',
        en: 'Combine Week 398 metrics, experimentation, and monetization terms to align on Q4 priorities with VP Marcus.',
      },
      intro: {
        vi: 'Trong cuộc họp Growth War Room cùng Phó chủ tịch Sản phẩm Marcus, tỷ lệ kích hoạt người dùng mới quý 3 giảm mạnh dù lượng truy cập tăng. Hãy dùng phân tích cohort và kỷ luật thử nghiệm để sắp xếp lại roadmap!',
        en: 'In a Growth War Room with VP of Product Marcus, Q3 activation slid even as traffic climbed. Use cohort rigor and monetization insight to reprioritize the Q4 roadmap!',
      },
      vocab: [
        {
          en: 'onboarding',
          ipa: '/ˈɑːn.bɔːr.dɪŋ/',
          vi: 'quy trình hướng dẫn và đưa người dùng mới làm quen sản phẩm',
          example: 'Shortening onboarding from seven steps to three lifted first-day task completion immediately.',
          exampleVi: 'Rút gọn quy trình nhập cuộc từ bảy bước xuống ba bước giúp tỷ lệ hoàn thành tác vụ ngày đầu tăng ngay lập tức.',
        },
        {
          en: 'bottleneck',
          ipa: '/ˈbɑː.təl.nek/',
          vi: 'điểm nghẽn làm tắc luồng chuyển đổi hoặc vận hành',
          example: 'Email verification turned out to be the single biggest bottleneck on mobile signup.',
          exampleVi: 'Xác thực email hóa ra là điểm nghẽn lớn nhất khi người dùng đăng ký trên di động.',
        },
        {
          en: 'roadmap',
          ipa: '/ˈroʊd.mæp/',
          vi: 'lộ trình phát triển sản phẩm theo từng giai đoạn',
          example: 'We stripped three cosmetic widgets off the Q4 roadmap to fund core retention work.',
          exampleVi: 'Chúng tôi gạt ba tiện ích trang trí khỏi lộ trình Q4 để dồn lực cho hạng mục giữ chân cốt lõi.',
        },
        {
          en: 'prioritize',
          ipa: '/praɪˈɔːr.ə.taɪz/',
          vi: 'sắp xếp thứ tự ưu tiên, dồn nguồn lực vào hạng mục tác động cao nhất',
          example: 'Resource constraints force every growth squad to prioritize ruthlessly.',
          exampleVi: 'Giới hạn nguồn lực buộc mọi nhóm tăng trưởng phải sắp xếp thứ tự ưu tiên một cách quyết liệt.',
        },
      ],
      patterns: [
        {
          en: 'Before adding shiny features to the [roadmap], let’s [prioritize] clearing the [onboarding] [bottleneck].',
          vi: 'Trước khi thêm tính năng hào nhoáng vào [lộ trình], hãy [ưu tiên] thông thoáng [điểm nghẽn] ở bước [nhập cuộc].',
        },
      ],
      pronunciation: [
        {
          sound: 'onboarding /ˈɑːn.bɔːr.dɪŋ/ · prioritize /praɪˈɔːr.ə.taɪz/',
          ipa: '/ˈɑːn.bɔːr.dɪŋ · praɪˈɔːr.ə.taɪz/',
          tip: {
            vi: 'Nhấn âm OR trong "prioritize" và giữ âm /z/ cuối rõ.',
            en: 'Stress OR in "prioritize" and finish on a clean /z/.',
          },
          example: 'onboarding · bottleneck · roadmap · prioritize',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Traffic hit an all-time high this quarter, so why are investors questioning our growth numbers?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Top-of-funnel traffic is a vanity metric when cohort analysis shows steep day-seven churn.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Point taken—where is the biggest bottleneck in our new-user journey right now?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Forced team setup during onboarding adds too much friction before users grasp our value proposition.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Marcus',
          text: 'Should we also cut the price of our Pro tier immediately to lift lifetime value?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Not without a controlled test—let’s prioritize onboarding fixes on the Q4 roadmap and validate tiering changes to statistical significance.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt họp Growth War Room với VP Marcus và thu âm đề xuất ưu tiên Q4 trong 1 phút.',
          en: 'Complete all 6 War Room turns with VP Marcus and record your 1-minute Q4 roadmap pitch.',
        },
      ],
      voicePromptEn: 'Let’s prioritize clearing our onboarding bottleneck on the Q4 roadmap before running statistically significant tiering tests.',
      voicePromptVi: 'Hãy ưu tiên giải tỏa điểm nghẽn nhập cuộc trên lộ trình Q4 trước khi chạy các thử nghiệm phân tầng giá đủ ý nghĩa thống kê.',
      nextDayTeaser: {
        vi: 'Tuần 399: Tranh biện Oxford: Mở bài, Chất vấn & Kết luận!',
        en: 'Week 399: Oxford-Style Debate: Opening, Rebuttal & Closing!',
      },
      rolePlay: {
        scenario: {
          vi: 'Phòng chiến lược tăng trưởng cùng Phó chủ tịch Sản phẩm Marcus: xử lý sụt giảm kích hoạt Q3 và tái ưu tiên lộ trình Q4.',
          en: 'Growth War Room with VP of Product Marcus: diagnose Q3 activation drop and reprioritize Q4.',
        },
        partnerName: 'Marcus (VP of Product)',
        learnerRole: 'Trưởng nhóm Tăng trưởng Sản phẩm (Growth Lead)',
        lines: [
          {
            speaker: 'partner',
            en: 'We generated record top-of-funnel signups in Q3, yet board feedback was surprisingly skeptical. Why?',
            vi: 'Quý 3 ta đạt lượng đăng ký đầu phễu kỷ lục, nhưng hội đồng quản trị lại phản hồi khá hoài nghi. Vì sao vậy?',
          },
          {
            speaker: 'learner',
            en: 'Raw signups act like a vanity metric—our cohort data shows heavy early churn driving acquisition cost above lifetime value.',
            vi: 'Số đăng ký thô chỉ là chỉ số ảo—dữ liệu cohort cho thấy tỷ lệ rời bỏ sớm cao khiến chi phí thu hút vượt giá trị vòng đời.',
            hint: {
              vi: 'Dùng "vanity metric", "cohort", "churn", "acquisition cost", "lifetime value".',
              en: 'Use "vanity metric", "cohort", "churn", "acquisition cost", and "lifetime value".',
            },
          },
          {
            speaker: 'partner',
            en: 'That hurts to hear, but it explains the pressure. Where exactly is the conversion bottleneck?',
            vi: 'Nghe xót thật nhưng giải thích đúng áp lực hiện tại. Chính xác thì điểm nghẽn chuyển đổi nằm ở đâu?',
          },
          {
            speaker: 'learner',
            en: 'Our five-step onboarding creates huge friction before users ever feel our core value proposition or build stickiness.',
            vi: 'Quy trình nhập cuộc năm bước tạo ma sát quá lớn trước khi người dùng kịp cảm nhận giá trị cốt lõi hay độ gắn bó.',
            hint: {
              vi: 'Dùng "onboarding", "friction", "value proposition" và "stickiness".',
              en: 'Use "onboarding", "friction", "value proposition", and "stickiness".',
            },
          },
          {
            speaker: 'partner',
            en: 'Sales pushed a quick discount yesterday and claims it lifted upgrades 12%. Should we roll that tiering change out tomorrow?',
            vi: 'Đội kinh doanh vừa thử giảm giá nhanh hôm qua và bảo lượt nâng cấp tăng 12%. Mai ta tung thay đổi gói đó luôn nhé?',
          },
          {
            speaker: 'learner',
            en: 'No—one promo day is a confounding variable lacking statistical significance; let’s prioritize onboarding on the Q4 roadmap and test tiering cleanly.',
            vi: 'Không—một ngày khuyến mãi là biến gây nhiễu và chưa đủ ý nghĩa thống kê; hãy ưu tiên sửa bước nhập cuộc trên lộ trình Q4 rồi thử phân tầng bài bản.',
            hint: {
              vi: 'Dùng "confounding variable", "statistical significance", "prioritize", "roadmap", "tiering".',
              en: 'Use "confounding variable", "statistical significance", "prioritize", "roadmap", and "tiering".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_399 = buildWeekLessons({
  weekNumber: 399,
  level: 'Level B2→C1',
  weekTitleVi: 'Tranh biện Oxford: Mở bài, Chất vấn & Kết luận',
  weekTitleEn: 'Oxford-Style Debate: Opening, Rebuttal & Closing',
  days: [
    {
      dayNumber: 1,
      slug: 'oxford-motion-framing-definitions',
      title: {
        vi: 'Mở bài Tranh biện Oxford: Định nghĩa kiến nghị & Gánh nặng chứng minh',
        en: 'Motion Framing & Strategic Definitions',
      },
      subtitle: {
        vi: 'motion, proposition, opposition, burden of proof',
        en: 'Set the boundaries of the debate in your opening 45 seconds',
      },
      goal: {
        vi: 'Thiết lập khung tranh biện chặt chẽ cho phe Ủng hộ (Proposition) hoặc Phản đối (Opposition) và xác định rõ gánh nặng chứng minh.',
        en: 'Frame an Oxford-style motion cleanly and establish the exact burden of proof for your side.',
      },
      intro: {
        vi: 'Trong tranh biện chuẩn Oxford ("This House believes that..."), người mở bài giỏi không lao vào kể lể ví dụ ngay. Họ định nghĩa công bằng kiến nghị (motion), chốt tiêu chí phân định thắng thua và chỉ rõ gánh nặng chứng minh (burden of proof) thuộc về bên nào.',
        en: 'In Oxford-style debate ("This House believes that..."), strong openers never jump straight into random examples. They define the motion fairly, set the judging standard, and establish the exact burden of proof.',
      },
      vocab: [
        {
          en: 'motion',
          ipa: '/ˈmoʊ.ʃən/',
          vi: 'kiến nghị / đề tài chính thức được đem ra tranh biện',
          example: 'Tonight’s motion asks whether sovereign wealth funds should divest entirely from fossil fuels.',
          exampleVi: 'Kiến nghị tối nay đặt câu hỏi liệu các quỹ đầu tư quốc gia có nên thoái vốn hoàn toàn khỏi nhiên liệu hóa thạch hay không.',
        },
        {
          en: 'proposition',
          ipa: '/ˌprɑː.pəˈzɪʃ.ən/',
          vi: 'phe Ủng hộ (bên bảo vệ kiến nghị)',
          example: 'The proposition opened by anchoring the debate in long-term fiscal risk.',
          exampleVi: 'Phe Ủng hộ mở màn bằng cách neo cuộc tranh biện vào rủi ro tài khóa dài hạn.',
        },
        {
          en: 'opposition',
          ipa: '/ˌɑː.pəˈzɪʃ.ən/',
          vi: 'phe Phản đối (bên bác bỏ kiến nghị)',
          example: 'The opposition argued that immediate divestment shifts assets to less accountable buyers.',
          exampleVi: 'Phe Phản đối lập luận rằng thoái vốn tức thì chỉ đẩy tài sản sang những người mua kém trách nhiệm hơn.',
        },
        {
          en: 'burden of proof',
          ipa: '/ˈbɝː.dən əv pruːf/',
          vi: 'gánh nặng chứng minh (nghĩa vụ phải chứng tỏ điều gì để thuyết phục giám khảo)',
          example: 'Our burden of proof today is not perfection, but demonstrable net harm reduction.',
          exampleVi: 'Gánh nặng chứng minh của chúng tôi hôm nay không phải sự hoàn hảo tuyệt đối, mà là giảm thiểu thiệt hại ròng có kiểm chứng.',
        },
      ],
      patterns: [
        {
          en: 'Speaking for the [proposition], we accept the [burden of proof] under this [motion] to show why reform outperforms the status quo.',
          vi: 'Đại diện cho [phe Ủng hộ], chúng tôi nhận [gánh nặng chứng minh] theo [kiến nghị] này để chỉ ra vì sao cải cách vượt trội hơn hiện trạng.',
        },
      ],
      pronunciation: [
        {
          sound: 'proposition /ˌprɑː.pəˈzɪʃ.ən/ · opposition /ˌɑː.pəˈzɪʃ.ən/',
          ipa: '/ˌprɑː.pəˈzɪʃ.ən · ˌɑː.pəˈzɪʃ.ən/',
          tip: {
            vi: 'Phân biệt âm đầu: "prop-" (/prɑː/) cho Ủng hộ vs. "op-" (/ɑː/) cho Phản đối; cả hai đều nhấn âm ZISH.',
            en: 'Contrast initial syllables: "prop-" (/prɑː/) vs. "op-" (/ɑː/), both stressing ZISH.',
          },
          example: 'motion · proposition · opposition · burden of proof',
        },
      ],
      audioLines: [
        'Ladies and gentlemen, tonight’s motion reads: This House would ban targeted algorithmic ads for minors.',
        'Speaking for the proposition, we define targeted ads as behaviorally profiled feeds, not generic sponsorship.',
        'The opposition cannot win simply by praising digital revenue; they must justify psychological risk to teenagers.',
        'Our burden of proof is straightforward: demonstrate clear net benefit to youth well-being with workable enforcement.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mở bài Oxford mẫu và tự mở bài 30 giây cho kiến nghị cấm điện thoại trong giờ học.',
          en: 'Listen to the 4 opening lines and deliver a 30-second motion framing on banning phones in schools.',
        },
      ],
      voicePromptEn: 'As the proposition under this motion, our burden of proof is to show clear net harm reduction over the status quo.',
      voicePromptVi: 'Với tư cách phe Ủng hộ trong kiến nghị này, gánh nặng chứng minh của chúng tôi là cho thấy mức giảm thiệt hại ròng rõ rệt so với hiện trạng.',
      nextDayTeaser: {
        vi: 'Ngày 2: Nghe phân tích trụ cột lập luận nguyên tắc & thực chứng trong tranh biện!',
        en: 'Day 2: Building principled & empirical debate pillars!',
      },
    },
    {
      dayNumber: 2,
      slug: 'principled-empirical-debate-pillars',
      title: {
        vi: 'Xây dựng trụ cột lập luận Nguyên tắc & Thực chứng',
        en: 'Constructing Principled & Pragmatic Pillars',
      },
      subtitle: {
        vi: 'premise, empirically, precedent, coherent',
        en: 'Back moral claims with real-world precedent and causal logic',
      },
      goal: {
        vi: 'Nghe phân tích cấu trúc bài nói tranh biện và nhận diện sự kết hợp giữa tiền đề đạo lý (premise) với tiền lệ thực nghiệm (empirical precedent).',
        en: 'Analyze debate speeches that pair principled premises with empirically grounded precedents.',
      },
      intro: {
        vi: 'Một bài tranh biện C1 không bao giờ đứng trên một chân. Nếu chỉ nói đạo lý suông, đối thủ sẽ bảo bạn viển vông; nếu chỉ ném số liệu, bài nói thiếu tầm vóc. Sự kết hợp giữa tiền đề rõ ràng (premise) và tiền lệ thực chứng (empirically grounded precedent) tạo nên lập luận mạch lạc (coherent).',
        en: 'A C1 debate speech stands on two legs: a clear moral premise and empirically verified precedent. Together they form a coherent case that withstands cross-examination.',
      },
      vocab: [
        {
          en: 'premise',
          ipa: '/ˈprem.ɪs/',
          vi: 'tiền đề lập luận (giả định nền tảng làm điểm tựa cho suy luận)',
          example: 'Our first pillar rests on the premise that public infrastructure must prioritize equity over margin.',
          exampleVi: 'Trụ cột đầu tiên của chúng tôi dựa trên tiền đề rằng hạ tầng công cộng phải ưu tiên công bằng hơn biên lợi nhuận.',
        },
        {
          en: 'empirically',
          ipa: '/ɪmˈpɪr.ɪ.kəl.i/',
          vi: 'dựa trên thực nghiệm, số liệu quan sát thực tế chứ không chỉ suy đoán',
          example: 'Congestion pricing has been empirically shown to cut peak inner-city gridlock by a quarter.',
          exampleVi: 'Thu phí tắc nghẽn đã được chứng minh bằng thực nghiệm giúp giảm một phần tư tình trạng ùn tắc nội đô giờ cao điểm.',
        },
        {
          en: 'precedent',
          ipa: '/ˈpres.ə.dənt/',
          vi: 'tiền lệ (sự việc hoặc chính sách từng diễn ra trước đó làm cơ sở tham chiếu)',
          example: 'Cities from Stockholm to Singapore offer a workable precedent for transparent transit reinvestment.',
          exampleVi: 'Các thành phố từ Stockholm đến Singapore cung cấp tiền lệ khả thi cho việc tái đầu tư giao thông công cộng minh bạch.',
        },
        {
          en: 'coherent',
          ipa: '/koʊˈhɪr.ənt/',
          vi: 'mạch lạc, nhất quán, các ý gắn kết chặt chẽ với nhau',
          example: 'Even under heavy questioning, her two-pillar framework remained remarkably coherent.',
          exampleVi: 'Ngay cả khi bị chất vấn gắt, khung lập luận hai trụ cột của cô ấy vẫn giữ được độ mạch lạc đáng nể.',
        },
      ],
      patterns: [
        {
          en: 'Built on a clear moral [premise] and backed [empirically] by urban [precedent], our case forms a [coherent] whole.',
          vi: 'Được xây trên một [tiền đề] đạo lý rõ ràng và hậu thuẫn [bằng thực nghiệm] từ [tiền lệ] đô thị, lập luận của ta tạo thành tổng thể [mạch lạc].',
        },
      ],
      pronunciation: [
        {
          sound: 'premise /ˈprem.ɪs/ · precedent /ˈpres.ə.dənt/',
          ipa: '/ˈprem.ɪs · ˈpres.ə.dənt/',
          tip: {
            vi: 'Đừng nhầm "precedent" (PRES-uh-duhnt, tiền lệ) với "president" (PREZ-uh-duhnt, tổng thống): âm giữa dùng /s/ nhẹ!',
            en: 'Keep /s/ in "precedent" (PRES-uh-duhnt) rather than /z/ as in "president".',
          },
          example: 'premise · empirically · precedent · coherent',
        },
      ],
      audioLines: [
        'In tonight’s congestion-pricing debate, the proposition avoided vague idealism and built two crisp pillars.',
        'First, they established the premise that shared urban air is a public good, not a free parking subsidy.',
        'Second, they proved empirically through Stockholm’s precedent that bus speeds rose once traffic tolls launched.',
        'Because principle and data reinforced each other, the judges praised the speech as unusually coherent.',
      ],
      missionSteps: [
        {
          vi: 'Nghe đoạn phân tích bài tranh biện về thu phí nội đô, làm 3 câu trắc nghiệm và nhắc lại 2 trụ cột của phe Ủng hộ.',
          en: 'Listen to the congestion-pricing debate breakdown, answer the 3 quiz questions, and restate both pillars.',
        },
      ],
      voicePromptEn: 'Combining a principled premise with an empirically tested precedent keeps our debate structure coherent.',
      voicePromptVi: 'Kết hợp một tiền đề nguyên tắc với tiền lệ đã kiểm chứng thực nghiệm giúp cấu trúc tranh biện luôn mạch lạc.',
      nextDayTeaser: {
        vi: 'Ngày 3: Điểm chất vấn (Points of Information) & Bắt bài ngụy biện!',
        en: 'Day 3: Points of Information & exposing logical fallacies!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe phân tích chiến lược mở màn của phe Ủng hộ trong chủ đề thu phí tắc nghẽn và chọn đáp án đúng.',
          en: 'Listen to the analysis of the proposition’s congestion-pricing case and pick the correct answer.',
        },
        items: [
          {
            id: 'w399-d2-q1',
            audioText: 'First, they established the premise that shared urban air is a public good, not a free parking subsidy.',
            question: {
              vi: 'Trụ cột đầu tiên của phe Ủng hộ dựa trên tiền đề nào?',
              en: 'What core premise underpins the proposition’s first pillar?',
            },
            options: [
              'Private drivers should receive larger fuel subsidies',
              'Shared urban air is a public good rather than a free subsidy for drivers',
              'Public buses are too slow to justify city investment',
              'Suburban commuters never visit downtown districts',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Họ đặt tiền đề rằng không khí đô thị là tài sản công chung chứ không phải khoản trợ cấp miễn phí cho xe cá nhân.',
              en: 'They establish the premise that shared urban air is a public good, not a free subsidy.',
            },
          },
          {
            id: 'w399-d2-q2',
            audioText: 'Second, they proved empirically through Stockholm’s precedent that bus speeds rose once traffic tolls launched.',
            question: {
              vi: 'Tiền lệ của Stockholm chứng minh điều gì bằng thực nghiệm?',
              en: 'What did Stockholm’s precedent empirically demonstrate?',
            },
            options: [
              'Traffic tolls eliminated every bus route downtown',
              'Bus speeds increased after traffic tolls were introduced',
              'Retail sales collapsed across Stockholm within weeks',
              'Toll cameras cost more than building new highways',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Dữ liệu thực nghiệm từ Stockholm cho thấy tốc độ xe buýt tăng lên sau khi áp dụng phí giao thông.',
              en: 'Stockholm’s precedent empirically showed that bus speeds rose after tolls launched.',
            },
          },
          {
            id: 'w399-d2-q3',
            audioText: 'Because principle and data reinforced each other, the judges praised the speech as unusually coherent.',
            question: {
              vi: 'Vì sao ban giám khảo đánh giá cao bài nói này?',
              en: 'Why did the judges praise the proposition’s opening speech?',
            },
            options: [
              'Because the speaker avoided citing any foreign cities',
              'Because moral principles and empirical data reinforced one another cohesively',
              'Because the opposition failed to show up on time',
              'Because the speech lasted under sixty seconds',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Sự kết hợp bổ trợ lẫn nhau giữa nguyên tắc đạo lý và dữ liệu thực tế tạo nên bài nói cực kỳ mạch lạc.',
              en: 'Principled reasoning and empirical evidence reinforced each other into a coherent case.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'points-of-information-cross-examination',
      title: {
        vi: 'Điểm chất vấn (POI) & Vạch trần lỗi ngụy biện',
        en: 'Points of Information & Sharp Cross-Examination',
      },
      subtitle: {
        vi: 'point of information, interject, fallacy, straw man',
        en: 'Ask 10-second razor-sharp questions and expose distortions',
      },
      goal: {
        vi: 'Đặt câu hỏi chất vấn (Point of Information) sắc gọn dưới 12 giây và vạch trần ngay chiêu đánh tráo lập luận (straw man).',
        en: 'Deliver crisp sub-12-second Points of Information and call out straw-man fallacies cleanly.',
      },
      intro: {
        vi: 'Nét đặc sắc nhất của tranh biện Oxford là Point of Information (POI)—khoảnh khắc bạn giơ tay chen ngang ngắn gọn để xoáy thẳng vào lỗ hổng của đối thủ, hoặc từ chối khéo khi họ bóp méo ý bạn thành "người rơm" (straw man).',
        en: 'A signature thrill of Oxford debate is the Point of Information (POI)—a brief interjection targeting a rival’s weak link—along with calling out fallacies like the straw man.',
      },
      vocab: [
        {
          en: 'point of information',
          ipa: '/pɔɪnt əv ˌɪn.fɚˈmeɪ.ʃən/',
          vi: 'điểm chất vấn ngắn (câu hỏi hoặc phản bác chen ngang trong lượt nói của đối thủ)',
          example: 'Keep every point of information under twelve seconds so the speaker cannot dodge the core trap.',
          exampleVi: 'Hãy giữ mọi điểm chất vấn dưới mười hai giây để người nói không kịp lảng tránh cái bẫy cốt lõi.',
        },
        {
          en: 'interject',
          ipa: '/ˌɪn.tɚˈdʒekt/',
          vi: 'chen lời ngắn gọn (theo đúng luật tranh biện để chất vấn)',
          example: 'She rose smoothly to interject the moment her opponent misquoted the tax figures.',
          exampleVi: 'Cô ấy đứng dậy chen lời chất vấn đúng khoảnh khắc đối thủ trích dẫn sai số liệu thuế.',
        },
        {
          en: 'fallacy',
          ipa: '/ˈfæl.ə.si/',
          vi: 'lỗi ngụy biện trong tư duy logic',
          example: 'Equating tighter safety audits with total censorship commits a false-equivalence fallacy.',
          exampleVi: 'Đánh đồng việc siết kiểm tra an toàn với kiểm duyệt toàn diện là mắc lỗi ngụy biện tương đương sai.',
        },
        {
          en: 'straw man',
          ipa: '/ˈstrɔː mæn/',
          vi: 'ngụy biện "bù nhìn rơm" (bóp méo quan điểm đối thủ cho dễ công kích)',
          example: 'The opposition attacked a straw man by claiming we want to shut down every rural clinic.',
          exampleVi: 'Phe Phản đối đã tấn công một hình nộm rơm khi vu rằng chúng tôi muốn đóng cửa mọi trạm y tế nông thôn.',
        },
      ],
      patterns: [
        {
          en: 'On a [point of information]: isn’t your critique a classic [straw man] [fallacy], since we explicitly excluded small firms?',
          vi: 'Xin phép [chất vấn nhanh]: chẳng phải phê bình của bạn là lỗi [ngụy biện] [bù nhìn rơm] điển hình sao, vì chúng tôi đã loại trừ doanh nghiệp nhỏ?',
        },
      ],
      pronunciation: [
        {
          sound: 'interject /ˌɪn.tɚˈdʒekt/ · fallacy /ˈfæl.ə.si/',
          ipa: '/ˌɪn.tɚˈdʒekt · ˈfæl.ə.si/',
          tip: {
            vi: 'Nhấn âm JECT trong "interject" và âm đầu FAL trong "fallacy".',
            en: 'Stress JECT in "interject" and FAL in "fallacy".',
          },
          example: 'point of information · interject · fallacy · straw man',
        },
      ],
      audioLines: [
        'A deadly point of information never sounds like a mini-speech; it lands like a single surgical question.',
        'When you interject, force your opponent into a binary corner they cannot smoothly explain away.',
        'Equally vital, never let a rival get away with turning your nuanced policy into a straw man.',
        'Name the fallacy calmly, restate your actual claim, and reclaim control of the floor.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và luyện nói một câu POI dưới 10 giây xoáy vào mâu thuẫn của phe đối lập.',
          en: 'Listen and deliver a sharp 10-second Point of Information exposing an opponent’s contradiction.',
        },
      ],
      voicePromptEn: 'On a point of information, attacking a straw-man fallacy ignores the safeguards built right into our policy.',
      voicePromptVi: 'Xin phép chất vấn: việc công kích một ngụy biện bù nhìn rơm đã phớt lờ hoàn toàn các cơ chế bảo vệ nằm ngay trong chính sách của chúng tôi.',
      nextDayTeaser: {
        vi: 'Ngày 4: Phản biện có cấu trúc & Phân tích điểm xung đột (Clash)!',
        en: 'Day 4: Structured rebuttal & direct clash analysis!',
      },
    },
    {
      dayNumber: 4,
      slug: 'structured-rebuttal-clash-analysis',
      title: {
        vi: 'Phản biện có cấu trúc & Xử lý điểm xung đột (Clash)',
        en: 'Structured Rebuttal & Clash Analysis',
      },
      subtitle: {
        vi: 'rebuttal, refute, concede, undermine',
        en: 'Concede minor points strategically to shatter the core thesis',
      },
      goal: {
        vi: 'Thực hiện phản biện theo tầng bậc: nhượng bộ chiến thuật (concede) những chi tiết phụ để dồn lực bác bỏ (refute) và làm sụp đổ luận điểm lõi.',
        en: 'Execute layered rebuttal by conceding minor points strategically while refuting and undermining core claims.',
      },
      intro: {
        vi: 'Người tranh biện nghiệp dư cố gắng cãi lại từng câu một của đối thủ. Cao thủ Oxford thực hiện "even if" rebuttal: nhượng bộ khéo léo (concede) điểm phụ, rồi dùng đòn quyết định đánh sập (undermine) tiền đề cốt lõi nhất.',
        en: 'Novice debaters try to fight every trivial detail. Skilled Oxford speakers concede minor ground ("even if that were true...") to focus fire and undermine the opponent’s load-bearing pillar.',
      },
      vocab: [
        {
          en: 'rebuttal',
          ipa: '/rɪˈbʌt̬.əl/',
          vi: 'phần phản biện trực diện bác lại luận điểm của đối phương',
          example: 'Her opening rebuttal grouped three scattered opposition claims under one fatal flaw.',
          exampleVi: 'Phần phản biện mở màn của cô ấy gom ba luận điểm rời rạc của phe đối lập vào cùng một lỗ hổng chí mạng.',
        },
        {
          en: 'refute',
          ipa: '/rɪˈfjuːt/',
          vi: 'bác bỏ hoàn toàn bằng lập luận hoặc bằng chứng thuyết phục',
          example: 'Treasury data completely refutes the claim that remote-work visas drain local tax revenue.',
          exampleVi: 'Số liệu Bộ Tài chính bác bỏ hoàn toàn nhận định rằng thị thực làm việc từ xa làm thất thoát nguồn thu thuế địa phương.',
        },
        {
          en: 'concede',
          ipa: '/kənˈsiːd/',
          vi: 'nhượng bộ, thừa nhận một phần điểm hợp lý của đối phương (thường để chuyển hướng phản công)',
          example: 'We freely concede short-term compliance friction, yet that barely outweighs decade-long savings.',
          exampleVi: 'Chúng tôi sẵn sàng thừa nhận ma sát tuân thủ ngắn hạn, nhưng điều đó khó lòng lớn hơn khoản tiết kiệm suốt thập kỷ.',
        },
        {
          en: 'undermine',
          ipa: '/ˌʌn.dɚˈmaɪn/',
          vi: 'làm suy yếu từ gốc, xói mòn tính vững chắc của lập luận',
          example: 'Ignoring enforcement costs fundamentally undermines the opposition’s alternative model.',
          exampleVi: 'Việc phớt lờ chi phí thực thi đã làm suy yếu từ gốc mô hình thay thế của phe Phản đối.',
        },
      ],
      patterns: [
        {
          en: 'Even if we [concede] minor transition delays, longitudinal data [refutes] their forecast and [undermines] their central [rebuttal].',
          vi: 'Ngay cả khi ta [thừa nhận] chậm trễ chuyển đổi nhỏ, dữ liệu dài hạn vẫn [bác bỏ] dự báo của họ và [làm sụp đổ] [phản biện] trung tâm.',
        },
      ],
      pronunciation: [
        {
          sound: 'rebuttal /rɪˈbʌt̬.əl/ · refute /rɪˈfjuːt/',
          ipa: '/rɪˈbʌt̬.əl · rɪˈfjuːt/',
          tip: {
            vi: 'Nhấn âm BUT trong "rebuttal" và FYOOT trong "refute".',
            en: 'Stress BUT in "rebuttal" and FYOOT in "refute".',
          },
          example: 'rebuttal · refute · concede · undermine',
        },
      ],
      audioLines: [
        'Line-by-line rebuttal wastes precious speaking time on arguments that barely decide the round.',
        'Instead, strategically concede small transitional costs so you sound fair and confident to judges.',
        'Then deploy your strongest evidence to refute the assumption holding up their entire case.',
        'Once you undermine that central link, their secondary examples collapse automatically.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thực hành 1 câu phản biện kiểu "Even if we concede..., it still undermines..."',
          en: 'Listen and craft one strategic "even if we concede..., it still undermines..." rebuttal sentence.',
        },
      ],
      voicePromptEn: 'Even if we concede modest transition friction, empirical precedent refutes their warning and undermines their core case.',
      voicePromptVi: 'Ngay cả khi thừa nhận ma sát chuyển đổi nhỏ, tiền lệ thực nghiệm vẫn bác bỏ cảnh báo của họ và làm sụp đổ lập luận lõi.',
      nextDayTeaser: {
        vi: 'Ngày 5: So sánh trọng lượng tác động & Đóng bài kết (Closing Whip)!',
        en: 'Day 5: Weighing impacts & delivering a commanding closing whip!',
      },
    },
    {
      dayNumber: 5,
      slug: 'weighing-impacts-closing-whip',
      title: {
        vi: 'Cân đo tác động & Nghệ thuật kết bài (Closing Whip)',
        en: 'Weighing Impacts & Framing the Closing Whip',
      },
      subtitle: {
        vi: 'weigh, outweigh, synthesis, compelling',
        en: 'Show judges why your side’s benefits matter most overall',
      },
      goal: {
        vi: 'Đóng vai trò người chốt bài (Closing Whip) biết cân đo tác động hai bên (weighing) và chứng minh lợi ích phe mình áp đảo (outweigh) phe kia.',
        en: 'Deliver a compelling closing whip speech that weighs competing clashes and proves your impacts outweigh the rival side.',
      },
      intro: {
        vi: 'Trong bài kết luận Oxford, bạn không được phép đưa thêm luận điểm mới hoàn toàn—nhiệm vụ của bạn là tổng hợp (synthesis) toàn bộ cuộc chiến qua những điểm xung đột chính và thuyết phục giám khảo vì sao giá trị bên bạn bảo vệ nặng ký hơn (outweigh).',
        en: 'Closing whip speeches avoid brand-new arguments; instead, they deliver a decisive synthesis showing judges why your impacts clearly outweigh your opponent’s.',
      },
      vocab: [
        {
          en: 'weigh',
          ipa: '/weɪ/',
          vi: 'cân nhắc, so sánh trọng lượng tầm quan trọng giữa hai tác động đối lập',
          example: 'Judges must weigh irreversible ecological loss against temporary quarterly profit.',
          exampleVi: 'Giám khảo phải cân đo giữa tổn thất sinh thái không thể đảo ngược với lợi nhuận tạm thời theo quý.',
        },
        {
          en: 'outweigh',
          ipa: '/ˌaʊtˈweɪ/',
          vi: 'nặng ký hơn, vượt trội hơn hẳn về tầm ảnh hưởng hoặc giá trị',
          example: 'Long-term public health gains decisively outweigh short-term compliance inconvenience.',
          exampleVi: 'Lợi ích sức khỏe cộng đồng dài hạn vượt trội dứt khoát so với sự bất tiện tuân thủ ngắn hạn.',
        },
        {
          en: 'synthesis',
          ipa: '/ˈsɪn.θə.sɪs/',
          vi: 'sự tổng hợp cô đọng các luồng tranh luận thành bức tranh toàn cảnh',
          example: 'A crisp closing synthesis frames the entire round around two decisive clashes.',
          exampleVi: 'Một bản tổng hợp kết bài sắc nét gói gọn toàn bộ trận đấu xoay quanh hai điểm xung đột quyết định.',
        },
        {
          en: 'compelling',
          ipa: '/kəmˈpel.ɪŋ/',
          vi: 'hấp dẫn, có sức thuyết phục mạnh mẽ không thể làm ngơ',
          example: 'Personal testimony paired with national data made her closing appeal deeply compelling.',
          exampleVi: 'Lời chứng thực cá nhân kết hợp dữ liệu quốc gia khiến lời kết của cô ấy giàu sức thuyết phục sâu sắc.',
        },
      ],
      patterns: [
        {
          en: 'When we [weigh] both sides in [synthesis], irreversible harm to vulnerable citizens clearly [outweighs] minor administrative delay—making our case far more [compelling].',
          vi: 'Khi [cân đo] hai phe trong bức tranh [tổng hợp], tổn hại không thể đảo ngược lên nhóm yếu thế rõ ràng [nặng ký hơn] sự chậm trễ hành chính nhỏ—khiến lập luận ta [thuyết phục] hơn hẳn.',
        },
      ],
      pronunciation: [
        {
          sound: 'outweigh /ˌaʊtˈweɪ/ · synthesis /ˈsɪn.θə.sɪs/',
          ipa: '/ˌaʊtˈweɪ · ˈsɪn.θə.sɪs/',
          tip: {
            vi: 'Nhấn âm WEIGH trong "outweigh" và giữ âm /θ/ đầu lưỡi rõ ở "synthesis": SIN-thuh-sis.',
            en: 'Stress WEIGH in "outweigh" and articulate /θ/ clearly in "synthesis".',
          },
          example: 'weigh · outweigh · synthesis · compelling',
        },
      ],
      audioLines: [
        'At the end of a sharp debate, both teams usually walk away with a few valid points.',
        'That is why your closing whip must explicitly weigh competing outcomes on scale, duration, and reversibility.',
        'Show judges why structural protection for millions outweighs marginal friction for a handful of firms.',
        'A disciplined synthesis leaves one compelling takeaway ringing in the room as you sit down.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm 45 giây kết bài Oxford cân đo lợi ích dài hạn và chi phí ngắn hạn theo đúng cấu trúc weighing.',
          en: 'Record a 45-second Oxford closing whip weighing long-term impact against short-term friction.',
        },
      ],
      voicePromptEn: 'In our closing synthesis, when we weigh irreversible public harm against brief transition costs, our case clearly outweighs theirs.',
      voicePromptVi: 'Trong phần tổng hợp kết bài, khi cân đo tổn hại công cộng khó đảo ngược với chi phí chuyển đổi ngắn hạn, lập luận của chúng tôi rõ ràng nặng ký hơn.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây phản đòn chất vấn ngay tại bục diễn giả!',
        en: 'Day 6: 8-second Speed Drill handling live podium clashes!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week399-debate-clash-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Đối đáp chất vấn & Xử lý xung đột tại bục',
        en: 'Speed Drill: Rapid Clash & Rebuttal Under Pressure',
      },
      subtitle: {
        vi: 'counterclaim, reiterate, pivotal, untenable',
        en: 'Pivot smoothly from hostile questions in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ ngay tại bục diễn giả để bẻ gãy phản đề (counterclaim) thiếu cơ sở (untenable) và nhấn lại điểm mấu chốt.',
        en: 'Counter hostile interjections in 8 seconds by dismantling untenable counterclaims and reiterating pivotal impacts.',
      },
      intro: {
        vi: 'Ở trận tranh biện thật, bạn chỉ có vài giây để đáp trả một câu hỏi gài bẫy trước khi mất nhịp nói. Speed Drill Tuần 399 rèn bạn gọi tên lập luận không thể đứng vững (untenable) và kéo khán giả về điểm mấu chốt (pivotal).',
        en: 'In live debates, you have seconds to defuse a trap question without losing momentum. Week 399 Speed Drill trains you to expose untenable counterclaims and reiterate your pivotal clash.',
      },
      vocab: [
        {
          en: 'counterclaim',
          ipa: '/ˈkaʊn.tɚ.kleɪm/',
          vi: 'phản đề / lập luận đối trọng đưa ra để chống lại luận điểm chính',
          example: 'Their counterclaim overlooks three independent audits published since 2022.',
          exampleVi: 'Phản đề của họ bỏ qua ba báo cáo kiểm toán độc lập công bố từ năm 2022.',
        },
        {
          en: 'reiterate',
          ipa: '/riˈɪt̬.ə.reɪt/',
          vi: 'nhấn mạnh lại, nhắc lại ngắn gọn để khắc sâu thông điệp then chốt',
          example: 'Let me reiterate our central threshold before moving to global comparisons.',
          exampleVi: 'Cho phép tôi nhấn mạnh lại tiêu chí trung tâm của chúng tôi trước khi chuyển sang so sánh toàn cầu.',
        },
        {
          en: 'pivotal',
          ipa: '/ˈpɪv.ə.təl/',
          vi: 'then chốt, giữ vai trò bản lề quyết định cục diện',
          example: 'Enforcement capacity proved the pivotal clash that decided the championship round.',
          exampleVi: 'Năng lực thực thi chính là điểm xung đột bản lề quyết định vòng chung kết.',
        },
        {
          en: 'untenable',
          ipa: '/ʌnˈten.ə.bəl/',
          vi: 'không thể bảo vệ nổi, đứng không vững trước lý lẽ hoặc thực tế',
          example: 'Maintaining unverified self-regulation has become politically and ethically untenable.',
          exampleVi: 'Việc duy trì cơ chế tự quản thiếu kiểm chứng đã trở nên không thể bảo vệ nổi cả về chính trị lẫn đạo đức.',
        },
      ],
      patterns: [
        {
          en: 'That [counterclaim] is [untenable]—let me [reiterate] the [pivotal] reason our framework holds.',
          vi: '[Phản đề] đó đứng không vững—xin [nhấn mạnh lại] lý do [then chốt] giúp khung lập luận của ta đứng vững.',
        },
      ],
      pronunciation: [
        {
          sound: 'reiterate /riˈɪt̬.ə.reɪt/ · untenable /ʌnˈten.ə.bəl/',
          ipa: '/riˈɪt̬.ə.reɪt · ʌnˈten.ə.bəl/',
          tip: {
            vi: 'Nhấn âm IT trong "reiterate" và TEN trong "untenable".',
            en: 'Stress IT in "reiterate" and TEN in "untenable".',
          },
          example: 'counterclaim · reiterate · pivotal · untenable',
        },
      ],
      audioLines: [
        'Never freeze when an opponent throws a dramatic counterclaim mid-speech.',
        'Expose why their assumption is untenable in one crisp clause, without raising your voice.',
        'Then reiterate the pivotal clash where your side holds the stronger moral and empirical ground.',
        'Composure under fire persuades undecided listeners faster than volume ever will.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill tranh biện trong 8 giây/câu với giọng điềm tĩnh, sắc bén.',
          en: 'Complete all 3 debate Speed Drill prompts within 8 seconds in a calm, authoritative tone.',
        },
      ],
      voicePromptEn: 'Because that counterclaim is empirically untenable, let me reiterate our pivotal safeguard before closing.',
      voicePromptVi: 'Vì phản đề đó không đứng vững về mặt thực nghiệm, cho phép tôi nhấn mạnh lại cơ chế bảo vệ then chốt trước khi khép lại.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Tranh biện Oxford tại sàn đấu về Quy định AI!',
        en: 'Day 7: Oxford Floor Debate Role-Play on AI Regulation!',
      },
      speedDrill: [
        {
          id: 'w399-sd1',
          promptEn: 'An opponent accuses you of wanting to ban all digital advertising everywhere. Knock down this distortion in 8 seconds.',
          promptVi: 'Đối thủ vu bạn muốn cấm sạch mọi quảng cáo số ở khắp nơi. Đánh gãy sự bóp méo này trong 8 giây.',
          sampleAnswerEn: 'That is a classic straw man—our motion strictly targets behavioral profiling of minors, not general brand ads.',
          sampleAnswerVi: 'Đó là ngụy biện bù nhìn rơm điển hình—kiến nghị của chúng tôi chỉ nhắm vào quảng cáo theo dõi hành vi trẻ vị thành niên, không cấm quảng cáo chung.',
          targetSeconds: 8,
        },
        {
          id: 'w399-sd2',
          promptEn: 'You concede that a new safety audit takes extra weeks. Pivot straight back to why your side still wins.',
          promptVi: 'Bạn thừa nhận bước kiểm định an toàn mới tốn thêm vài tuần. Xoay trục ngay về lý do phe bạn vẫn thắng.',
          sampleAnswerEn: 'Even if we concede brief review delays, preventing irreversible public harm clearly outweighs short-term impatience.',
          sampleAnswerVi: 'Ngay cả khi thừa nhận chậm trễ thẩm định ngắn hạn, việc ngăn tổn hại công cộng khó đảo ngược vẫn nặng ký hơn nhiều.',
          targetSeconds: 8,
        },
        {
          id: 'w399-sd3',
          promptEn: 'Deliver a punchy 1-sentence closing weigh-off showing why precedent beats hypothetical panic.',
          promptVi: 'Nói 1 câu chốt cân đo sắc bén chứng minh tiền lệ thực tế thắng nỗi lo giả định.',
          sampleAnswerEn: 'To reiterate our pivotal clash, proven international precedent renders their worst-case counterclaim untenable.',
          sampleAnswerVi: 'Xin nhấn lại điểm xung đột then chốt: tiền lệ quốc tế đã kiểm chứng khiến phản đề kịch bản xấu nhất của họ hoàn toàn đứng không vững.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week399-oxford-ai-regulation-roleplay',
      title: {
        vi: 'Nhập vai: Tranh biện Oxford về Kiểm soát AI trước khi phát hành',
        en: 'Role-Play: Oxford Floor Debate on AI Regulation',
      },
      subtitle: {
        vi: 'oversight, stifle, accountability, equitable',
        en: '6-turn Oxford clash with Opposition Whip Julian',
      },
      goal: {
        vi: 'Thực hành trọn vẹn quy trình tranh biện Oxford (mở khung, tiếp nhận POI, phản biện nhượng bộ và kết bài cân đo) trong chủ đề kiểm soát AI.',
        en: 'Execute full Oxford debate flow—framing, POI handling, strategic concession, and closing weighing—on AI oversight.',
      },
      intro: {
        vi: 'Chào mừng đến sàn tranh biện Oxford! Kiến nghị tối nay: "Hội đồng này tin rằng các mô hình AI nền tảng phải qua kiểm định an toàn độc lập trước khi phát hành thương mại." Đối thủ Julian thuộc phe Phản đối đang chờ chất vấn bạn!',
        en: 'Welcome to the Oxford floor! Tonight’s motion: "This House believes frontier AI models require independent pre-release safety audits." Opposition Whip Julian is ready to clash!',
      },
      vocab: [
        {
          en: 'oversight',
          ipa: '/ˈoʊ.vɚ.saɪt/',
          vi: 'sự giám sát độc lập để đảm bảo tuân thủ chuẩn mực',
          example: 'Independent oversight builds public trust before high-stakes algorithms enter hospitals.',
          exampleVi: 'Sự giám sát độc lập tạo dựng niềm tin công chúng trước khi các thuật toán rủi ro cao đi vào bệnh viện.',
        },
        {
          en: 'stifle',
          ipa: '/ˈstaɪ.fəl/',
          vi: 'bóp nghẹt, kìm hãm (thường dùng với đổi mới sáng tạo)',
          example: 'Poorly calibrated licensing rules could stifle open academic research without raising safety.',
          exampleVi: 'Quy định cấp phép hiệu chỉnh kém có thể bóp nghẹt nghiên cứu học thuật mở mà không tăng mức độ an toàn.',
        },
        {
          en: 'accountability',
          ipa: '/əˌkaʊn.təˈbɪl.ə.t̬i/',
          vi: 'trách nhiệm giải trình rõ ràng khi có hậu quả phát sinh',
          example: 'Pre-deployment testing establishes clear legal accountability before harm scales globally.',
          exampleVi: 'Kiểm thử trước khi triển khai thiết lập trách nhiệm giải trình pháp lý rõ ràng trước khi thiệt hại lan rộng toàn cầu.',
        },
        {
          en: 'equitable',
          ipa: '/ˈek.wɪ.t̬ə.bəl/',
          vi: 'công bằng, hợp lý giữa các nhóm hoặc quy mô tổ chức khác nhau',
          example: 'Tiered audit fees keep safety compliance equitable for smaller university labs.',
          exampleVi: 'Mức phí kiểm định phân tầng giúp việc tuân thủ an toàn công bằng hơn cho các phòng thí nghiệm đại học nhỏ.',
        },
      ],
      patterns: [
        {
          en: 'Targeted [oversight] establishes [accountability] without [stifling] labs, provided fee waivers keep access [equitable].',
          vi: 'Sự [giám sát] đúng trọng tâm thiết lập [trách nhiệm giải trình] mà không [bóp nghẹt] phòng lab, miễn là miễn giảm phí giúp tiếp cận [công bằng].',
        },
      ],
      pronunciation: [
        {
          sound: 'stifle /ˈstaɪ.fəl/ · equitable /ˈek.wɪ.t̬ə.bəl/',
          ipa: '/ˈstaɪ.fəl · ˈek.wɪ.t̬ə.bəl/',
          tip: {
            vi: 'Đọc "equitable" với âm đầu EK-wuh-tuh-buhl, tránh nhầm thành "ee-quit-".',
            en: 'Pronounce "equitable" as EK-wuh-tuh-buhl rather than "ee-quit-".',
          },
          example: 'oversight · stifle · accountability · equitable',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Our burden is clear: mandatory pre-release audits will stifle small startups and hand monopolies to tech giants.',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'That is a straw man—our motion exempts low-compute research and applies oversight only to frontier-scale models.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Point of information: won’t slow bureaucratic reviews still hand a permanent lead to unregulated rivals?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'We concede brief review timelines, yet aviation precedent proves empirically that safety oversight accelerates mass adoption.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Julian',
          text: 'Even so, why not rely on voluntary industry pledges and post-harm lawsuits instead?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Voluntary pledges are untenable without accountability; weighing irreversible societal risk against minor audit friction makes our case far more compelling.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tranh biện Oxford với Julian và tự thu âm bài kết thúc 1 phút (Closing Whip) không nhìn giấy.',
          en: 'Complete all 6 Oxford debate turns with Julian and record an unscripted 1-minute Closing Whip.',
        },
      ],
      voicePromptEn: 'Targeted oversight enforces accountability equitably, and weighing irreversible risk makes our closing synthesis compelling.',
      voicePromptVi: 'Giám sát đúng trọng tâm thực thi trách nhiệm giải trình một cách công bằng, và việc cân đo rủi ro khó đảo ngược khiến bản tổng hợp kết bài đầy sức thuyết phục.',
      nextDayTeaser: {
        vi: 'Tuần 400: Đọc hiểu văn bản dài & Rút trích lập luận ngầm!',
        en: 'Week 400: Long-Form Reading & Implicit Arguments!',
      },
      rolePlay: {
        scenario: {
          vi: 'Tranh biện Oxford tại hội trường cùng Julian (phe Phản đối) về kiến nghị kiểm định an toàn độc lập trước khi phát hành AI.',
          en: 'Oxford Floor Debate with Opposition Whip Julian on independent pre-release AI safety audits.',
        },
        partnerName: 'Julian (Opposition Whip)',
        learnerRole: 'Người kết bài Phe Ủng hộ (Proposition Closing Whip)',
        lines: [
          {
            speaker: 'partner',
            en: 'Let the House notice the opposition’s core warning: blanket licensing rules will stifle every university lab and open-source developer.',
            vi: 'Xin hội trường lưu ý cảnh báo cốt lõi của phe Phản đối: quy định cấp phép đồng loạt sẽ bóp nghẹt mọi phòng lab đại học và nhà phát triển mã nguồn mở.',
          },
          {
            speaker: 'learner',
            en: 'That attacks a straw man—under this motion’s burden of proof, oversight applies strictly above frontier compute thresholds, keeping small research equitable.',
            vi: 'Đó là tấn công hình nộm rơm—theo gánh nặng chứng minh của kiến nghị, giám sát chỉ áp dụng trên ngưỡng tính toán tuyến đầu, giữ công bằng cho nghiên cứu nhỏ.',
            hint: {
              vi: 'Dùng "straw man", "burden of proof", "oversight" và "equitable".',
              en: 'Use "straw man", "burden of proof", "oversight", and "equitable".',
            },
          },
          {
            speaker: 'partner',
            en: 'Point of information! Even at the frontier tier, won’t mandatory safety delays hurt competitiveness?',
            vi: 'Xin phép chất vấn! Ngay cả ở tầng tuyến đầu, chẳng phải sự chậm trễ kiểm định bắt buộc vẫn làm giảm sức cạnh tranh sao?',
          },
          {
            speaker: 'learner',
            en: 'We freely concede brief audit friction, yet aviation and pharmaceutical precedent proves empirically that trusted standards unlock wider adoption.',
            vi: 'Chúng tôi sẵn sàng thừa nhận ma sát kiểm định ngắn hạn, nhưng tiền lệ hàng không và dược phẩm chứng minh bằng thực nghiệm rằng chuẩn tin cậy giúp mở rộng chấp nhận nhanh hơn.',
            hint: {
              vi: 'Dùng "concede", "precedent" và "empirically".',
              en: 'Use "concede", "precedent", and "empirically".',
            },
          },
          {
            speaker: 'partner',
            en: 'Why can’t voluntary corporate safety pledges achieve the same goal without statutory enforcement?',
            vi: 'Tại sao các cam kết an toàn tự nguyện của doanh nghiệp không thể đạt mục tiêu tương tự mà khỏi cần luật bắt buộc?',
          },
          {
            speaker: 'learner',
            en: 'Unverified self-regulation is untenable for real accountability; in closing synthesis, irreversible public harm clearly outweighs short-term developer delays.',
            vi: 'Cơ chế tự quản thiếu kiểm chứng đứng không vững về trách nhiệm giải trình; tổng hợp kết bài, tổn hại công cộng khó đảo ngược nặng ký hơn hẳn sự chậm trễ ngắn hạn.',
            hint: {
              vi: 'Dùng "untenable", "accountability", "synthesis" và "outweighs".',
              en: 'Use "untenable", "accountability", "synthesis", and "outweighs".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_400 = buildWeekLessons({
  weekNumber: 400,
  level: 'Level B2→C1',
  weekTitleVi: 'Đọc hiểu văn bản dài & Rút trích lập luận ngầm',
  weekTitleEn: 'Long-Form Reading & Implicit Arguments',
  days: [
    {
      dayNumber: 1,
      slug: 'mapping-thesis-structure-long-essays',
      title: {
        vi: 'Vẽ bản đồ luận điểm trong bài luận dài & Cú chuyển mạch ngầm',
        en: 'Mapping Thesis Structure Across Long Essays',
      },
      subtitle: {
        vi: 'implicit, underlying premise, rhetorical shift, signpost',
        en: 'Track how an author’s real claim evolves across 1,500 words',
      },
      goal: {
        vi: 'Nắm bắt cấu trúc lập luận của bài đọc dài chuẩn C1 bằng cách phát hiện các điểm chuyển mạch tu từ (rhetorical shift) và tiền đề ẩn.',
        en: 'Map long-form C1 essays by spotting subtle rhetorical shifts, structural signposts, and implicit premises.',
      },
      intro: {
        vi: 'Bài đọc C1 dài không bao giờ đặt luận điểm chính gọn ghẽ ở câu đầu tiên rồi hết. Tác giả thường mở bằng một góc nhìn phổ biến để rồi lật ngược mạch văn ở đoạn ba qua một cú chuyển tu từ (rhetorical shift), bộc lộ lập luận ngầm (implicit) thật sự.',
        en: 'Long C1 essays rarely hand you a neat thesis in paragraph one. Authors often summarize conventional wisdom first, then execute a quiet rhetorical shift mid-essay to reveal their implicit central claim.',
      },
      vocab: [
        {
          en: 'implicit',
          ipa: '/ɪmˈplɪs.ɪt/',
          vi: 'ngầm ẩn, không nói toạc ra nhưng hàm ý rõ qua mạch lập luận',
          example: 'An implicit critique of short-term shareholder pressure runs beneath every paragraph of the essay.',
          exampleVi: 'Một lời phê bình ngầm nhắm vào áp lực cổ đông ngắn hạn chạy xuyên suốt từng đoạn của bài tiểu luận.',
        },
        {
          en: 'underlying premise',
          ipa: '/ˌʌn.dɚˈlaɪ.ɪŋ ˈprem.ɪs/',
          vi: 'tiền đề nền tảng ẩn sau bề mặt câu chữ của tác giả',
          example: 'Once you spot the author’s underlying premise, her policy skepticism becomes completely predictable.',
          exampleVi: 'Một khi nhận ra tiền đề nền tảng của tác giả, thái độ hoài nghi chính sách của bà trở nên hoàn toàn dễ đoán.',
        },
        {
          en: 'rhetorical shift',
          ipa: '/rɪˈtɔːr.ɪ.kəl ʃɪft/',
          vi: 'cú chuyển hướng tu từ (thay đổi giọng điệu hoặc lập trường ở giữa bài viết)',
          example: 'Notice the rhetorical shift in paragraph four, where admiration turns sharply into warning.',
          exampleVi: 'Hãy chú ý cú chuyển hướng tu từ ở đoạn bốn, nơi sự ngưỡng mộ chuyển ngoặt thành lời cảnh báo.',
        },
        {
          en: 'signpost',
          ipa: '/ˈsaɪn.poʊst/',
          vi: 'tín hiệu chỉ dẫn cấu trúc (từ nối hoặc câu chuyển giúp độc giả theo mạch ý)',
          example: 'Subtle signposts like "admittedly" or "yet beneath that consensus" signal an incoming pivot.',
          exampleVi: 'Các tín hiệu chỉ dẫn tinh tế như "thừa nhận rằng" hay "nhưng bên dưới đồng thuận đó" báo hiệu cú bẻ lái sắp tới.',
        },
      ],
      patterns: [
        {
          en: 'Past the opening summary, a sharp [rhetorical shift] acts as a [signpost] revealing the author’s [implicit] [underlying premise].',
          vi: 'Qua phần tóm tắt mở đầu, một [cú chuyển tu từ] sắc nét đóng vai trò [chỉ dẫn] phơi bày [tiền đề nền tảng] [ngầm ẩn] của tác giả.',
        },
      ],
      pronunciation: [
        {
          sound: 'implicit /ɪmˈplɪs.ɪt/ · rhetorical /rɪˈtɔːr.ɪ.kəl/',
          ipa: '/ɪmˈplɪs.ɪt · rɪˈtɔːr.ɪ.kəl/',
          tip: {
            vi: 'Nhấn âm PLIS trong "implicit" và giữ âm "h" câm trong "rhetorical": ruh-TOR-ih-kuhl.',
            en: 'Stress PLIS in "implicit" and keep the "h" silent in "rhetorical": ruh-TOR-ih-kuhl.',
          },
          example: 'implicit · underlying premise · rhetorical shift · signpost',
        },
      ],
      audioLines: [
        'Skimming only the opening paragraph of a C1 article often tricks readers into picking the wrong main idea.',
        'Long-form writers frequently spend two paragraphs summarizing a popular theory before dismantling it.',
        'Watch for a quiet rhetorical shift signaled by a signpost like "tempting as that diagnosis sounds."',
        'That turn uncovers the author’s underlying premise and the implicit argument tying the whole piece together.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và giải thích bằng tiếng Anh lý do người đọc dễ chọn sai đáp án "ý chính" nếu chỉ đọc đoạn đầu.',
          en: 'Listen and explain in English why reading only paragraph one leads to wrong main-idea answers.',
        },
      ],
      voicePromptEn: 'Tracking each rhetorical shift and signpost prevents skimmers from missing an essay’s implicit underlying premise.',
      voicePromptVi: 'Theo sát từng cú chuyển hướng tu từ và tín hiệu chỉ dẫn giúp người đọc lướt không bỏ sót tiền đề nền tảng ngầm ẩn của bài luận.',
      nextDayTeaser: {
        vi: 'Ngày 2: Đọc vị giọng điệu rào đón (Hedging), lưỡng lự & mỉa mai tinh tế!',
        en: 'Day 2: Reading between the lines—hedging, ambivalence & dry irony!',
      },
    },
    {
      dayNumber: 2,
      slug: 'reading-tone-hedging-irony-between-lines',
      title: {
        vi: 'Đọc vị giọng điệu rào đón (Hedging), Hoài nghi & Mỉa mai ngầm',
        en: 'Reading Between the Lines: Tone, Hedging & Irony',
      },
      subtitle: {
        vi: 'hedging, ambivalent, disdain, measured',
        en: 'Decode what a writer really thinks beneath polite academic prose',
      },
      goal: {
        vi: 'Nhận diện chính xác thái độ thật của tác giả (chừng mực, lưỡng lự hay khinh miệt kín đáo) qua ngôn ngữ rào đón và lựa chọn tính từ.',
        en: 'Identify an author’s genuine stance—measured, ambivalent, or quietly disdainful—through hedging cues and word choice.',
      },
      intro: {
        vi: 'Tác giả học thuật hay báo chí uy tín hiếm khi viết thẳng "Ý tưởng này thật ngớ ngẩn". Thay vào đó, họ dùng ngôn ngữ rào đón (hedging), giữ giọng điệu chừng mực (measured) hoặc lồng chút mỉa mai kín đáo để bộc lộ thái độ lưỡng lự hay coi thường.',
        en: 'Serious essayists rarely shout "This policy is foolish." Instead, they deploy cautious hedging, a measured register, or subtle irony to reveal ambivalence or quiet disdain.',
      },
      vocab: [
        {
          en: 'hedging',
          ipa: '/ˈhedʒ.ɪŋ/',
          vi: 'cách diễn đạt rào đón thận trọng (dùng "may", "appears to", "arguably" để tránh khẳng định tuyệt đối)',
          example: 'Heavy hedging like "ostensibly" and "seems poised to" signals the columnist doubts the forecast.',
          exampleVi: 'Mật độ từ rào đón dày như "bề ngoài có vẻ" hay "dường như sắp" cho thấy cây bút nghi ngờ dự báo này.',
        },
        {
          en: 'ambivalent',
          ipa: '/æmˈbɪv.ə.lənt/',
          vi: 'lưỡng lự, mang hai luồng cảm xúc hoặc đánh giá trái chiều cùng lúc',
          example: 'The historian remains ambivalent about rapid urbanization, praising mobility while mourning lost neighborhoods.',
          exampleVi: 'Nhà sử học giữ thái độ hai chiều về đô thị hóa nhanh, vừa khen tính kết nối vừa tiếc các khu phố cũ biến mất.',
        },
        {
          en: 'disdain',
          ipa: '/dɪsˈdeɪn/',
          vi: 'sự khinh miệt, xem thường kín đáo hoặc lạnh lùng',
          example: 'Calling the committee’s report "an exercise in decorative bureaucracy" drips with quiet disdain.',
          exampleVi: 'Gọi báo cáo của ủy ban là "bài tập hành chính mang tính trang trí" chứa đầy sự khinh miệt kín đáo.',
        },
        {
          en: 'measured',
          ipa: '/ˈmeʒ.ɚd/',
          vi: 'chừng mực, điềm đạm, cân nhắc kỹ lưỡng không thái quá',
          example: 'Despite heated criticism online, the panel issued a remarkably measured rebuttal.',
          exampleVi: 'Bất chấp chỉ trích gay gắt trên mạng, hội đồng vẫn đưa ra phản hồi hết sức chừng mực.',
        },
      ],
      patterns: [
        {
          en: 'Behind a [measured] surface and deliberate [hedging], the essayist’s word choices betray unmistakable [disdain] rather than mere [ambivalent] curiosity.',
          vi: 'Đằng sau vẻ [chừng mực] và cách [rào đón] có chủ đích, từ ngữ của tác giả để lộ sự [coi thường] rõ rệt chứ không chỉ là tò mò [lưỡng lự].',
        },
      ],
      pronunciation: [
        {
          sound: 'ambivalent /æmˈbɪv.ə.lənt/ · measured /ˈmeʒ.ɚd/',
          ipa: '/æmˈbɪv.ə.lənt · ˈmeʒ.ɚd/',
          tip: {
            vi: 'Nhấn âm BIV trong "ambivalent" và đọc "measured" gọn 2 âm tiết MEZH-urd với âm /ʒ/.',
            en: 'Stress BIV in "ambivalent" and pronounce "measured" as MEZH-urd with /ʒ/.',
          },
          example: 'hedging · ambivalent · disdain · measured',
        },
      ],
      audioLines: [
        'In her long essay on smart-city pilots, Dr. Lin adopts a deceptively measured opening tone.',
        'At first she uses careful hedging, noting that sensor networks "ostensibly promise greener traffic."',
        'Yet she soon exposes stalled maintenance budgets, revealing sharp disdain for glossy PR showcases.',
        'Still, she ends ambivalent rather than wholly hostile, crediting open transit data for genuine gains.',
      ],
      missionSteps: [
        {
          vi: 'Nghe phân tích giọng văn bài luận của Tiến sĩ Lin, trả lời 3 câu trắc nghiệm và tóm tắt thái độ cuối cùng của bà.',
          en: 'Listen to the breakdown of Dr. Lin’s essay, complete the 3-item quiz, and describe her final stance aloud.',
        },
      ],
      voicePromptEn: 'Careful hedging masks quiet disdain for PR hype, though her measured conclusion stays genuinely ambivalent.',
      voicePromptVi: 'Cách rào đón cẩn trọng che giấu thái độ khinh nhẹ đối với chiêu trò PR, dù kết luận chừng mực của bà vẫn giữ cái nhìn hai chiều.',
      nextDayTeaser: {
        vi: 'Ngày 3: Phanh phui giả định ngầm & Điểm mù ý thức hệ trong bài đọc!',
        en: 'Day 3: Uncovering unstated assumptions & ideological blind spots!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe phân tích sắc thái bài viết của Tiến sĩ Lin và chọn đáp án phản ánh đúng nhất ý đồ tác giả.',
          en: 'Listen to the tone analysis of Dr. Lin’s essay and choose the most accurate answer.',
        },
        items: [
          {
            id: 'w400-d2-q1',
            audioText: 'At first she uses careful hedging, noting that sensor networks "ostensibly promise greener traffic."',
            question: {
              vi: 'Việc tác giả dùng từ rào đón như "ostensibly" (bề ngoài có vẻ) cho thấy điều gì?',
              en: 'What does Dr. Lin’s use of hedging words like "ostensibly" signal?',
            },
            options: [
              'Total enthusiasm for every smart-city sensor proposal',
              'Skeptical distance from marketing promises that may not hold up',
              'Uncertainty about what green traffic means grammatically',
              'Full endorsement of municipal PR departments',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Từ "ostensibly" báo hiệu khoảng cách hoài nghi của tác giả trước lời hứa hẹn bề ngoài.',
              en: 'Hedging with "ostensibly" signals skeptical distance from surface promises.',
            },
          },
          {
            id: 'w400-d2-q2',
            audioText: 'Yet she soon exposes stalled maintenance budgets, revealing sharp disdain for glossy PR showcases.',
            question: {
              vi: 'Thái độ của Tiến sĩ Lin đối với các màn trình diễn PR hào nhoáng là gì?',
              en: 'How does Dr. Lin feel about glossy PR showcases?',
            },
            options: [
              'She expresses clear disdain for style without maintenance substance',
              'She sees PR showcases as essential to fund hardware repairs',
              'She remains completely neutral about stalled budgets',
              'She recommends spending even more on launch exhibitions',
            ],
            correctIndex: 0,
            explanation: {
              vi: 'Đoạn nghe nêu rõ bà bộc lộ sự khinh miệt sắc bén ("sharp disdain") dành cho những màn PR hào nhoáng thiếu thực chất.',
              en: 'The speaker explicitly notes Dr. Lin reveals sharp disdain for glossy PR showcases.',
            },
          },
          {
            id: 'w400-d2-q3',
            audioText: 'Still, she ends ambivalent rather than wholly hostile, crediting open transit data for genuine gains.',
            question: {
              vi: 'Vì sao kết luận của bà được mô tả là "ambivalent" chứ không phải chống đối hoàn toàn?',
              en: 'Why is her conclusion described as ambivalent rather than wholly hostile?',
            },
            options: [
              'Because she cancels her earlier critique of maintenance budgets',
              'Because she refuses to take any position on urban planning',
              'Because she still acknowledges real benefits from open transit data',
              'Because the editor cut the final paragraph for space',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Dù phê phán nặng nề chiêu trò PR, bà vẫn ghi nhận giá trị thực chất của dữ liệu giao thông mở, tạo thái độ hai chiều.',
              en: 'While critiquing hype, she still credits open transit data for real improvements.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'uncovering-unstated-assumptions-frames',
      title: {
        vi: 'Truy tìm giả định mặc nhiên & Điểm mù tư duy của tác giả',
        en: 'Uncovering Unstated Assumptions & Ideological Frames',
      },
      subtitle: {
        vi: 'presuppose, blind spot, ideological, selective',
        en: 'Spot what a text takes for granted without proving',
      },
      goal: {
        vi: 'Nhận diện những tiền đề chưa được chứng minh mà tác giả mặc nhiên coi là hiển nhiên (presuppose) cũng như cách chọn lọc dữ kiện thiên lệch.',
        en: 'Detect unstated assumptions an author presupposes alongside ideological blind spots and selective framing.',
      },
      intro: {
        vi: 'Câu hỏi khó nhất trong đề đọc hiểu C1 thường hỏi: "Tác giả đang ngầm mặc định điều gì?" Muốn trả lời chuẩn, bạn phải nhìn thấy điểm mù (blind spot) trong khung tư duy của tác giả và cách họ chọn lọc bằng chứng một chiều (selective).',
        en: 'The toughest C1 reading questions ask, "What does the author take for granted?" Answering accurately means spotting what an argument presupposes, plus its blind spots and selective evidence.',
      },
      vocab: [
        {
          en: 'presuppose',
          ipa: '/ˌpriː.səˈpoʊz/',
          vi: 'mặc nhiên giả định trước (coi điều gì đó là đúng sẵn mà không buồn chứng minh)',
          example: 'Claims that remote work kills mentorship presuppose that offices guarantee active coaching.',
          exampleVi: 'Nhận định làm việc từ xa giết chết việc kèm cặp mặc nhiên giả định rằng văn phòng luôn đảm bảo đào tạo tích cực.',
        },
        {
          en: 'blind spot',
          ipa: '/ˈblaɪnd spɑːt/',
          vi: 'điểm mù nhận thức (góc khuất quan trọng bị bỏ sót do thói quen tư duy)',
          example: 'Treating smartphone screen time solely as an individual willpower issue is a major policy blind spot.',
          exampleVi: 'Coi thời gian dùng điện thoại thuần túy là vấn đề ý chí cá nhân là một điểm mù chính sách lớn.',
        },
        {
          en: 'ideological',
          ipa: '/ˌaɪ.di.əˈlɑː.dʒɪ.kəl/',
          vi: 'thuộc về hệ tư tưởng, bị chi phối bởi niềm tin chính trị-xã hội định sẵn',
          example: 'Behind neutral economic jargon lies a deeply ideological preference for deregulation.',
          exampleVi: 'Đằng sau thuật ngữ kinh tế trung lập là thiên hướng hệ tư tưởng sâu sắc ủng hộ nới lỏng quản lý.',
        },
        {
          en: 'selective',
          ipa: '/səˈlek.tɪv/',
          vi: 'chọn lọc có chủ ý (chỉ nhặt dữ liệu có lợi và lờ đi dữ liệu bất lợi)',
          example: 'Citing only boom-year startups gives a dangerously selective portrait of entrepreneurship.',
          exampleVi: 'Chỉ trích dẫn các startup thời kỳ bùng nổ tạo ra bức tranh chọn lọc đầy sai lệch về khởi nghiệp.',
        },
      ],
      patterns: [
        {
          en: 'The passage [presupposes] universal broadband access—a telling [blind spot] reinforced by [selective] examples and an [ideological] frame.',
          vi: 'Đoạn văn [mặc nhiên giả định] mọi người đều có internet băng thông rộng—một [điểm mù] rõ nét bị củng cố bởi ví dụ [chọn lọc] và lăng kính [hệ tư tưởng].',
        },
      ],
      pronunciation: [
        {
          sound: 'presuppose /ˌpriː.səˈpoʊz/ · ideological /ˌaɪ.di.əˈlɑː.dʒɪ.kəl/',
          ipa: '/ˌpriː.səˈpoʊz · ˌaɪ.di.əˈlɑː.dʒɪ.kəl/',
          tip: {
            vi: 'Nhấn âm POSE trong "presuppose" và LODG trong "ideological".',
            en: 'Stress POSE in "presuppose" and LODG in "ideological".',
          },
          example: 'presuppose · blind spot · ideological · selective',
        },
      ],
      audioLines: [
        'Every persuasive article rests on quiet assumptions the writer hopes you never pause to question.',
        'When an author blames job-hopping purely on impatience, they presuppose stable wages were still on offer.',
        'Often that omission exposes a cultural blind spot shaped by an unspoken ideological lens.',
        'Always ask what counter-examples were left out by selective storytelling.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và tìm 1 giả định mặc nhiên ẩn sau câu: "Mọi sinh viên đều có thể tự học tốt hơn nhờ AI."',
          en: 'Listen and name one unstated assumption presupposed by the claim "Every student learns faster with AI tutors."',
        },
      ],
      voicePromptEn: 'Blaming burnout solely on personal habits presupposes flexible autonomy and reveals a selective blind spot.',
      voicePromptVi: 'Đổ lỗi kiệt sức thuần túy cho thói quen cá nhân đã mặc nhiên giả định sự tự chủ linh hoạt và lộ rõ điểm mù chọn lọc.',
      nextDayTeaser: {
        vi: 'Ngày 4: Thẩm định chất lượng bằng chứng & Phát hiện bước nhảy logic!',
        en: 'Day 4: Evaluating evidence quality & logical leaps!',
      },
    },
    {
      dayNumber: 4,
      slug: 'evaluating-evidence-quality-logical-gaps',
      title: {
        vi: 'Thẩm định chất lượng bằng chứng & Lỗ hổng suy diễn trong văn bản',
        en: 'Evaluating Evidence Quality & Logical Gaps',
      },
      subtitle: {
        vi: 'anecdotal, extrapolate, corroborate, unsubstantiated',
        en: 'Catch over-claiming from tiny stories to sweeping laws',
      },
      goal: {
        vi: 'Phân biệt bằng chứng giai thoại đơn lẻ (anecdotal) với dữ liệu được đối chứng chéo (corroborate) và phát hiện lỗi suy diễn quá đà (extrapolate).',
        en: 'Distinguish anecdotal stories from corroborated evidence and spot unjustified extrapolation.',
      },
      intro: {
        vi: 'Một bài báo hay kể chuyện rất cuốn: mở bài bằng câu chuyện của một nhân vật, rồi kết luận thành quy luật toàn xã hội! Ở trình độ C1, bạn phải tỉnh táo phân biệt chuyện kể cá nhân (anecdotal) với bằng chứng được kiểm chứng độc lập (corroborate).',
        en: 'Polished journalism often opens with one vivid personal portrait and leaps to a sweeping national rule. C1 readers pause to separate anecdotal color from corroborated proof and unsubstantiated extrapolation.',
      },
      vocab: [
        {
          en: 'anecdotal',
          ipa: '/ˌæn.ɪkˈdoʊ.təl/',
          vi: 'mang tính giai thoại / chuyện kể đơn lẻ chưa đủ đại diện thống kê',
          example: 'Three founders’ anecdotes remain purely anecdotal evidence, not proof of an industry trend.',
          exampleVi: 'Câu chuyện của ba nhà sáng lập mới chỉ là bằng chứng giai thoại, chưa phải chứng cứ cho xu hướng toàn ngành.',
        },
        {
          en: 'extrapolate',
          ipa: '/ɪkˈstræp.ə.leɪt/',
          vi: 'ngoại suy, suy rộng từ một mẫu nhỏ ra bức tranh lớn hơn (dễ bị quá đà)',
          example: 'You cannot safely extrapolate rural consumer behavior from an affluent urban pilot.',
          exampleVi: 'Bạn không thể ngoại suy an toàn hành vi tiêu dùng nông thôn từ một thử nghiệm tại đô thị giàu có.',
        },
        {
          en: 'corroborate',
          ipa: '/kəˈrɑː.bə.reɪt/',
          vi: 'củng cố, xác nhận chéo bằng nguồn chứng cứ độc lập khác',
          example: 'Satellite heat maps helped corroborate ground reports of illegal logging.',
          exampleVi: 'Bản đồ nhiệt vệ tinh giúp xác nhận chéo các báo cáo thực địa về nạn phá rừng trái phép.',
        },
        {
          en: 'unsubstantiated',
          ipa: '/ˌʌn.səbˈstæn.ʃi.eɪ.t̬ɪd/',
          vi: 'thiếu căn cứ xác thực, chưa có bằng chứng nâng đỡ đáng tin cậy',
          example: 'The columnist’s dramatic forecast of mass automation layoffs rested on unsubstantiated claims.',
          exampleVi: 'Dự báo giật gân của cây bút về làn sóng sa thải hàng loạt do tự động hóa dựa trên các khẳng định thiếu căn cứ.',
        },
      ],
      patterns: [
        {
          en: 'Because the author [extrapolates] sweeping conclusions from [anecdotal] interviews that no audit [corroborates], the core claim remains [unsubstantiated].',
          vi: 'Vì tác giả [suy rộng] kết luận lớn từ vài phỏng vấn [giai thoại] không có kiểm toán nào [xác nhận chéo], luận điểm lõi vẫn [thiếu căn cứ].',
        },
      ],
      pronunciation: [
        {
          sound: 'extrapolate /ɪkˈstræp.ə.leɪt/ · corroborate /kəˈrɑː.bə.reɪt/',
          ipa: '/ɪkˈstræp.ə.leɪt · kəˈrɑː.bə.reɪt/',
          tip: {
            vi: 'Nhấn âm STRAP trong "extrapolate" và ROB trong "corroborate".',
            en: 'Stress STRAP in "extrapolate" and ROB in "corroborate".',
          },
          example: 'anecdotal · extrapolate · corroborate · unsubstantiated',
        },
      ],
      audioLines: [
        'Vivid storytelling hooks readers, yet anecdotal profiles never prove nationwide causality.',
        'Spot the warning sign whenever a writer tries to extrapolate universal rules from a single city.',
        'Credible long-form reporting uses independent datasets to corroborate personal testimony.',
        'Without that cross-check, bold predictions collapse into unsubstantiated speculation.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và phê bình ngắn gọn một bài viết chỉ phỏng vấn 2 người rồi kết luận cho cả thế hệ.',
          en: 'Listen and critique aloud an article that interviews two people and extrapolates to an entire generation.',
        },
      ],
      voicePromptEn: 'Extrapolating national policy from anecdotal stories that no independent dataset corroborates leaves a thesis unsubstantiated.',
      voicePromptVi: 'Suy rộng chính sách quốc gia từ những câu chuyện giai thoại không có dữ liệu độc lập xác nhận chéo khiến luận điểm thiếu căn cứ.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp các góc nhìn trái chiều trong văn bản dài!',
        en: 'Day 5: Synthesizing competing perspectives in long-form texts!',
      },
    },
    {
      dayNumber: 5,
      slug: 'synthesizing-competing-perspectives-texts',
      title: {
        vi: 'Tổng hợp đa góc nhìn & Điểm hội tụ ngầm trong văn bản dài',
        en: 'Synthesizing Competing Perspectives in Long Texts',
      },
      subtitle: {
        vi: 'juxtapose, nuanced, reconcile, converge',
        en: 'Compare two complex passages without flattening differences',
      },
      goal: {
        vi: 'So sánh hai bài luận dài đối lập bằng cách đặt cạnh nhau (juxtapose) sắc thái riêng, dung hòa phần hợp lý (reconcile) và tìm điểm giao nhau.',
        en: 'Synthesize opposing long-form texts by juxtaposing nuanced tensions and identifying where arguments converge.',
      },
      intro: {
        vi: 'Dạng bài tổng hợp hai văn bản (cross-text synthesis) là đỉnh cao của đọc hiểu C1: Tác giả A và B tưởng chừng cãi nhau gay gắt, nhưng nếu đặt cạnh nhau (juxtapose), bạn sẽ thấy họ thực ra đồng thuận (converge) ở nguyên nhân gốc dù bất đồng ở giải pháp.',
        en: 'Cross-text synthesis defines advanced C1 reading: two writers may seem fiercely opposed until you juxtapose their premises and discover where their diagnoses quietly converge.',
      },
      vocab: [
        {
          en: 'juxtapose',
          ipa: '/ˌdʒʌk.stəˈpoʊz/',
          vi: 'đặt cạnh nhau để làm nổi bật sự tương phản hoặc tương đồng tinh tế',
          example: 'The chapter juxtaposes nineteenth-century rail booms with modern fiber-optic buildouts.',
          exampleVi: 'Chương sách đặt cạnh nhau cơn sốt đường sắt thế kỷ 19 và làn sóng phủ cáp quang hiện đại.',
        },
        {
          en: 'nuanced',
          ipa: '/ˈnuː.ɑːnst/',
          vi: 'giàu sắc thái tinh tế, nhiều tầng nghĩa chứ không đen-trắng đơn giản',
          example: 'Rather than taking a simplistic stance, Passage B offers a nuanced portrait of trade adjustment.',
          exampleVi: 'Thay vì chọn lập trường giản đơn, Đoạn B mang lại bức tranh giàu sắc thái về thích ứng thương mại.',
        },
        {
          en: 'reconcile',
          ipa: '/ˈrek.ən.saɪl/',
          vi: 'dung hòa, hóa giải mâu thuẫn bề mặt giữa hai quan điểm hoặc dữ liệu',
          example: 'Can we reconcile the authors’ optimism about productivity with their alarm over wage stagnation?',
          exampleVi: 'Ta có thể dung hòa sự lạc quan về năng suất của các tác giả với nỗi lo tiền lương trì trệ không?',
        },
        {
          en: 'converge',
          ipa: '/kənˈvɝːdʒ/',
          vi: 'hội tụ, gặp nhau tại cùng một điểm hoặc kết luận chung',
          example: 'Despite clashing remedies, both economists converge on diagnosing weak municipal transit.',
          exampleVi: 'Dù giải pháp đối chọi, cả hai nhà kinh tế đều hội tụ ở chẩn đoán hạ tầng giao thông đô thị yếu.',
        },
      ],
      patterns: [
        {
          en: 'When we [juxtapose] both [nuanced] essays, their policy tools diverge, yet they unexpectedly [converge]—allowing us to [reconcile] the tension.',
          vi: 'Khi [đặt cạnh nhau] hai bài luận [giàu sắc thái], công cụ chính sách của họ khác nhau nhưng bất ngờ [hội tụ]—giúp ta [dung hòa] căng thẳng.',
        },
      ],
      pronunciation: [
        {
          sound: 'juxtapose /ˌdʒʌk.stəˈpoʊz/ · reconcile /ˈrek.ən.saɪl/',
          ipa: '/ˌdʒʌk.stəˈpoʊz · ˈrek.ən.saɪl/',
          tip: {
            vi: 'Nhấn âm POSE trong "juxtapose" và âm đầu REK trong "reconcile".',
            en: 'Stress POSE in "juxtapose" and REK in "reconcile".',
          },
          example: 'juxtapose · nuanced · reconcile · converge',
        },
      ],
      audioLines: [
        'Superficial readers label two opposing articles simply "pro" and "con" and stop thinking.',
        'When you juxtapose careful arguments side by side, subtle areas of agreement emerge.',
        'Both writers may offer nuanced critiques of automation that actually converge on worker retraining.',
        'True C1 synthesis explains how to reconcile surface conflict with shared underlying concerns.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm 45 giây tóm tắt cách tìm điểm hội tụ (converge) giữa hai tác giả có giải pháp trái ngược nhau.',
          en: 'Record a 45-second summary explaining how two authors with opposite remedies can still converge on diagnosis.',
        },
      ],
      voicePromptEn: 'Juxtaposing both nuanced passages shows where their surface remedies diverge yet their core diagnoses converge.',
      voicePromptVi: 'Đặt hai đoạn văn giàu sắc thái cạnh nhau cho thấy nơi giải pháp bề mặt tách nhánh nhưng chẩn đoán cốt lõi lại hội tụ.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây suy luận ý đồ tác giả & hàm ý ngầm!',
        en: 'Day 6: 8-second Speed Drill on authorial intent & rapid inference!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week400-rapid-inference-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Suy luận hàm ý & Bóc tách ý đồ tác giả',
        en: 'Speed Drill: Rapid Inference & Authorial Intent',
      },
      subtitle: {
        vi: 'infer, connote, allude, skepticism',
        en: 'Pinpoint implied meaning and attitude in 8 seconds',
      },
      goal: {
        vi: 'Phản xạ nhanh để gọi tên hàm ý (infer), sắc thái liên tưởng từ ngữ (connote) và thái độ hoài nghi kín đáo của người viết.',
        en: 'Pinpoint implied arguments, loaded word connotations, and writer skepticism within 8 seconds.',
      },
      intro: {
        vi: 'Trong phòng thi C1 hay thảo luận học thuật, bạn không có 10 phút suy nghĩ cho một câu hỏi suy luận. Speed Drill Tuần 400 luyện mắt và miệng bạn bắt ngay hàm ý tác giả (infer), sắc thái chữ dùng (connote) và các ám chỉ văn hóa (allude).',
        en: 'In timed C1 reading exams and seminars, inference calls for instant clarity. Week 400 Speed Drill trains you to spot what writers infer, connote, and subtly allude to in 8 seconds.',
      },
      vocab: [
        {
          en: 'infer',
          ipa: '/ɪnˈfɝː/',
          vi: 'suy luận rút ra điều không viết thẳng từ các manh mối văn bản',
          example: 'From the author’s closing metaphor, readers can infer deep pessimism about voluntary pledges.',
          exampleVi: 'Từ ẩn dụ kết bài của tác giả, người đọc có thể suy ra nỗi bi quan sâu sắc về các cam kết tự nguyện.',
        },
        {
          en: 'connote',
          ipa: '/kəˈnoʊt/',
          vi: 'hàm chứa sắc thái liên tưởng phụ (vượt ngoài nghĩa đen từ điển)',
          example: 'Describing layoffs as "streamlining" tries to connote brisk efficiency rather than human disruption.',
          exampleVi: 'Mô tả việc sa thải là "tinh gọn" nhằm gợi liên tưởng đến hiệu quả gọn nhẹ thay vì xáo trộn con người.',
        },
        {
          en: 'allude',
          ipa: '/əˈluːd/',
          vi: 'ám chỉ gián tiếp, nhắc khéo tới một sự kiện hay tác phẩm mà không nói thẳng tên',
          example: 'The editorial alludes darkly to the 2008 credit freeze without naming a single bank.',
          exampleVi: 'Bài xã luận ám chỉ đầy lo ngại về cuộc đóng băng tín dụng năm 2008 mà không nêu tên một ngân hàng nào.',
        },
        {
          en: 'skepticism',
          ipa: '/ˈskep.tə.sɪ.zəm/',
          vi: 'thái độ hoài nghi có suy xét, chưa vội tin vào tuyên bố bề nổi',
          example: 'Healthy skepticism keeps readers from mistaking polished charts for verified causality.',
          exampleVi: 'Sự hoài nghi lành mạnh giúp người đọc không nhầm lẫn biểu đồ bóng bẩy với quan hệ nhân quả đã kiểm chứng.',
        },
      ],
      patterns: [
        {
          en: 'Readers can [infer] sharp [skepticism] from the verb choice, which subtly [connotes] waste and [alludes] to past bubbles.',
          vi: 'Người đọc có thể [suy ra] sự [hoài nghi] sắc nét qua cách chọn động từ, vốn ngầm [hàm ý] sự lãng phí và [ám chỉ] các bong bóng quá khứ.',
        },
      ],
      pronunciation: [
        {
          sound: 'connote /kəˈnoʊt/ · skepticism /ˈskep.tə.sɪ.zəm/',
          ipa: '/kəˈnoʊt · ˈskep.tə.sɪ.zəm/',
          tip: {
            vi: 'Nhấn âm NOTE trong "connote" và SKEP trong "skepticism".',
            en: 'Stress NOTE in "connote" and SKEP in "skepticism".',
          },
          example: 'infer · connote · allude · skepticism',
        },
      ],
      audioLines: [
        'Inference questions reward attention to tiny stylistic clues rather than sweeping guesses.',
        'Notice what an adjective connotes: "cosmetic fix" communicates far more skepticism than "minor update."',
        'Equally revealing is what a writer chooses to allude to indirectly in passing.',
        'Tie those clues together to infer the author’s true thesis accurately every time.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill đọc hiểu suy luận trong 8 giây/câu.',
          en: 'Complete all 3 inference Speed Drill prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'From adjectives that connote superficial hype, readers infer steady skepticism even when the writer merely alludes to failure.',
      voicePromptVi: 'Từ những tính từ hàm chứa sắc thái phô trương bề nổi, người đọc suy ra thái độ hoài nghi nhất quán ngay cả khi tác giả chỉ ám chỉ thất bại.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai Tọa đàm Cao học mổ xẻ bài xã luận kinh tế-xã hội!',
        en: 'Day 7: Graduate Seminar Role-Play dissecting a controversial op-ed!',
      },
      speedDrill: [
        {
          id: 'w400-sd1',
          promptEn: 'An author calls a sleek new transit app "a decorative bandage on cracked asphalt." What attitude can you infer?',
          promptVi: 'Tác giả gọi ứng dụng giao thông mới là "miếng băng cá nhân trang trí trên mặt đường nứt nẻ". Suy ra thái độ gì?',
          sampleAnswerEn: 'Readers infer sharp disdain—the metaphor connotes superficial tech hype ignoring physical infrastructure neglect.',
          sampleAnswerVi: 'Người đọc suy ra sự khinh nhẹ sắc bén—ẩn dụ đó hàm ý chiêu trò công nghệ bề nổi phớt lờ hạ tầng thực bị bỏ bê.',
          targetSeconds: 8,
        },
        {
          id: 'w400-sd2',
          promptEn: 'A writer spends 3 paragraphs praising market freedom, then writes "Yet freedom presupposes fair rules." What just happened?',
          promptVi: 'Tác giả dành 3 đoạn khen tự do thị trường, rồi viết "Nhưng tự do mặc nhiên đòi hỏi luật chơi công bằng." Chuyện gì vừa xảy ra?',
          sampleAnswerEn: 'That sentence signals a major rhetorical shift revealing the author’s implicit premise in favor of guardrails.',
          sampleAnswerVi: 'Câu đó báo hiệu cú chuyển hướng tu từ lớn, bộc lộ tiền đề ngầm của tác giả ủng hộ khung quy tắc bảo vệ.',
          targetSeconds: 8,
        },
        {
          id: 'w400-sd3',
          promptEn: 'An op-ed quotes two happy retirees to prove pension reform succeeded nationwide. Spot the evidentiary flaw in 8 seconds.',
          promptVi: 'Bài bình luận trích 2 người nghỉ hưu hài lòng để chứng minh cải cách hưu trí thành công toàn quốc. Chỉ ra lỗ hổng bằng chứng trong 8 giây.',
          sampleAnswerEn: 'It extrapolates a national conclusion from selective anecdotal stories with no independent data to corroborate it.',
          sampleAnswerVi: 'Bài viết ngoại suy kết luận toàn quốc từ vài chuyện kể giai thoại chọn lọc mà không có dữ liệu độc lập xác nhận chéo.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week400-graduate-seminar-oped-roleplay',
      title: {
        vi: 'Nhập vai: Tọa đàm Cao học mổ xẻ lập luận ngầm của bài xã luận',
        en: 'Role-Play: Graduate Seminar Dissecting an Op-Ed',
      },
      subtitle: {
        vi: 'subtext, caveat, rhetoric, dissect',
        en: '6-turn seminar close-reading dialogue with Prof. Nair',
      },
      goal: {
        vi: 'Vận dụng toàn bộ bộ công cụ đọc sâu Tuần 400 để mổ xẻ hàm ý (subtext), rào đón (caveat) và điểm mù lập luận cùng Giáo sư Nair.',
        en: 'Deploy Week 400 close-reading vocabulary to dissect subtext, caveats, and evidentiary flaws with Professor Nair.',
      },
      intro: {
        vi: 'Bạn đang ngồi trong buổi tọa đàm Cao học cùng Giáo sư Nair để mổ xẻ (dissect) một bài xã luận dài ca ngợi "thành phố 15 phút" nhưng ẩn chứa nhiều giả định ngầm và lời rào đón (caveat). Hãy phân tích sắc sảo từng lớp chữ nghĩa!',
        en: 'You are in a graduate seminar with Professor Nair dissecting a long-form op-ed on urban planning packed with subtext, subtle caveats, and selective evidence. Unpack every layer cleanly!',
      },
      vocab: [
        {
          en: 'subtext',
          ipa: '/ˈsʌb.tekst/',
          vi: 'tầng nghĩa ngầm ẩn sau văn bản chính thức',
          example: 'Beneath praise for boutique cafés, the essay’s subtext warns against pricing out working families.',
          exampleVi: 'Bên dưới lời khen các quán cà phê thời thượng, tầng nghĩa ngầm của bài viết cảnh báo nguy cơ đẩy các gia đình lao động ra ngoài.',
        },
        {
          en: 'caveat',
          ipa: '/ˈkæv.i.æt/',
          vi: 'lời dè chừng, điều kiện giới hạn đi kèm để tránh hiểu quá đà',
          example: 'Buried in footnote four sits a crucial caveat excluding outer-ring suburbs from the survey.',
          exampleVi: 'Nằm khuất ở chú thích bốn là một điều kiện giới hạn tối quan trọng loại trừ vùng ngoại ô xa khỏi khảo sát.',
        },
        {
          en: 'rhetoric',
          ipa: '/ˈret̬.ɚ.ɪk/',
          vi: 'lối tu từ, nghệ thuật ngôn từ nhằm thuyết phục (đôi khi hơi hoa mỹ lấn át thực chất)',
          example: 'Stripping away the dramatic rhetoric reveals a surprisingly thin empirical foundation.',
          exampleVi: 'Gạt bỏ lớp ngôn từ tu từ kịch tính sẽ lộ ra nền tảng thực nghiệm mỏng đến bất ngờ.',
        },
        {
          en: 'dissect',
          ipa: '/daɪˈsekt/',
          vi: 'mổ xẻ, phân tích chi tiết từng thành phần của một văn bản hay lập luận',
          example: 'Our seminar will dissect how paragraph transitions subtly steer reader sympathy.',
          exampleVi: 'Buổi tọa đàm hôm nay sẽ mổ xẻ cách các câu chuyển đoạn khéo léo dẫn dắt sự đồng cảm của độc giả.',
        },
      ],
      patterns: [
        {
          en: 'When we [dissect] the piece past its polished [rhetoric], a quiet [caveat] exposes the author’s true [subtext].',
          vi: 'Khi ta [mổ xẻ] bài viết vượt qua lớp [tu từ] bóng bẩy, một [điều kiện giới hạn] kín đáo đã phơi bày [tầng nghĩa ngầm] thật sự của tác giả.',
        },
      ],
      pronunciation: [
        {
          sound: 'caveat /ˈkæv.i.æt/ · dissect /daɪˈsekt/',
          ipa: '/ˈkæv.i.æt · daɪˈsekt/',
          tip: {
            vi: 'Đọc "caveat" 3 âm tiết KAV-ee-at (không đọc "kay-veet"); nhấn âm SEKT trong "dissect".',
            en: 'Pronounce "caveat" in three syllables (KAV-ee-at) and stress SEKT in "dissect".',
          },
          example: 'subtext · caveat · rhetoric · dissect',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Prof. Nair',
          text: 'At first read, this op-ed sounds wildly enthusiastic about pedestrian-only downtown zones, wouldn’t you say?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Only before paragraph four—that is where a quiet rhetorical shift introduces heavy hedging and skepticism.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Prof. Nair',
          text: 'Sharp catch! What implicit assumption did the author presuppose in criticizing commuter resistance?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'She presupposed reliable regional rail already exists, which reveals an obvious suburban blind spot.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Prof. Nair',
          text: 'And how strong is her evidence when she cites three thriving downtown bookstores?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Purely anecdotal—once you dissect the rhetoric and read her small caveat, the claim lacks independent data to corroborate it.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tọa đàm cùng Giáo sư Nair và tự thu âm bản phê bình văn bản 1 phút sắc bén.',
          en: 'Complete all 6 seminar turns with Prof. Nair and record a sharp 1-minute textual critique.',
        },
      ],
      voicePromptEn: 'When we dissect the op-ed beyond its warm rhetoric, a buried caveat and selective anecdotes reveal skeptical subtext.',
      voicePromptVi: 'Khi mổ xẻ bài xã luận vượt ra ngoài lớp ngôn từ ấm áp, một lời dè chừng bị chôn vùi và vài giai thoại chọn lọc phơi bày tầng nghĩa ngầm hoài nghi.',
      nextDayTeaser: {
        vi: 'Tuần 401: Luyện đề Nghe C1: Nhận diện thái độ & Chi tiết bẫy!',
        en: 'Week 401: C1 Listening Exam Drill: Attitude & Distractors!',
      },
      rolePlay: {
        scenario: {
          vi: 'Tọa đàm Cao học cùng Giáo sư Nair: phân tích lập luận ngầm, giọng điệu và chất lượng bằng chứng của một bài xã luận dài.',
          en: 'Graduate Seminar with Professor Nair: dissect implicit thesis, hedging, and evidence quality in a long-form op-ed.',
        },
        partnerName: 'Prof. Nair',
        learnerRole: 'Nghiên cứu sinh phản biện (Graduate Seminar Fellow)',
        lines: [
          {
            speaker: 'partner',
            en: 'Welcome to seminar. Judging by the glowing headline and paragraph one, does the columnist endorse car-free downtown zones?',
            vi: 'Chào mừng đến buổi tọa đàm. Nhìn tiêu đề rực rỡ và đoạn một, cây bút này có ủng hộ khu trung tâm cấm xe hơi không?',
          },
          {
            speaker: 'learner',
            en: 'Not genuinely—paragraph three triggers a sharp rhetorical shift where cautious hedging replaces enthusiasm and reveals quiet disdain.',
            vi: 'Không hẳn—đoạn ba kích hoạt cú chuyển hướng tu từ sắc nét, nơi cách rào đón thận trọng thay thế sự hào hứng và lộ rõ thái độ khinh nhẹ.',
            hint: {
              vi: 'Dùng "rhetorical shift", "hedging" và "disdain".',
              en: 'Use "rhetorical shift", "hedging", and "disdain".',
            },
          },
          {
            speaker: 'partner',
            en: 'Exactly. What does her critique of delivery-truck bans quietly presuppose about outer neighborhoods?',
            vi: 'Chính xác. Vậy lời chỉ trích lệnh cấm xe tải giao hàng của bà ấy đang mặc nhiên giả định điều gì về các khu ngoại ô?',
          },
          {
            speaker: 'learner',
            en: 'It presupposes zero alternative freight rail, exposing a blind spot shaped by selective evidence and an ideological frame.',
            vi: 'Nó mặc nhiên giả định không có đường sắt hàng hóa thay thế, phơi bày điểm mù do chọn lọc bằng chứng và lăng kính hệ tư tưởng.',
            hint: {
              vi: 'Dùng "presupposes", "blind spot", "selective" và "ideological".',
              en: 'Use "presupposes", "blind spot", "selective", and "ideological".',
            },
          },
          {
            speaker: 'partner',
            en: 'How should we evaluate those two interviews with frustrated café owners in the closing section?',
            vi: 'Ta nên đánh giá thế nào về hai cuộc phỏng vấn chủ quán cà phê bức xúc ở phần kết?',
          },
          {
            speaker: 'learner',
            en: 'As purely anecdotal color—once you dissect the rhetoric and spot her buried caveat, you infer sweeping generalizations remain unsubstantiated.',
            vi: 'Chỉ là màu sắc giai thoại—một khi mổ xẻ lớp tu từ và thấy lời dè chừng ẩn khuất, ta suy ra các khái quát hóa lớn vẫn thiếu căn cứ.',
            hint: {
              vi: 'Dùng "anecdotal", "dissect", "caveat", "infer" và "unsubstantiated".',
              en: 'Use "anecdotal", "dissect", "caveat", "infer", and "unsubstantiated".',
            },
          },
        ],
      },
    },
  ],
});

const WEEK_401 = buildWeekLessons({
  weekNumber: 401,
  level: 'Level B2→C1',
  weekTitleVi: 'Luyện đề Nghe C1: Nhận diện thái độ & Chi tiết bẫy',
  weekTitleEn: 'C1 Listening Exam Drill: Attitude & Distractors',
  days: [
    {
      dayNumber: 1,
      slug: 'speaker-attitude-prosody-hedges',
      title: {
        vi: 'Bắt thái độ người nói qua ngữ điệu (Prosody) & Từ rào đón',
        en: 'Recognizing Speaker Attitude Through Prosody & Hedges',
      },
      subtitle: {
        vi: 'exasperated, cautiously optimistic, dismissive, resigned',
        en: 'Hear subtle emotion before the speaker states an opinion',
      },
      goal: {
        vi: 'Phân biệt chính xác các sắc thái thái độ chuẩn đề thi C1 (bực bội chán nản, lạc quan thận trọng, gạt phắt hay cam chịu) qua nhịp thở, trọng âm và từ đệm.',
        en: 'Distinguish classic C1 attitude options—exasperated, cautiously optimistic, dismissive, or resigned—from vocal stress and hedges.',
      },
      intro: {
        vi: 'Trong bài Nghe C1 (như Cambridge C1 Advanced hay IELTS Part 3/4), người nói hiếm khi nói thẳng "Tôi rất bực mình". Họ thở dài nhẹ, kéo dài âm tiết hoặc dùng từ đệm để thể hiện thái độ bực bội (exasperated), gạt phắt (dismissive) hay lạc quan dè dặt (cautiously optimistic).',
        en: 'In C1 listening exams, speakers rarely announce "I am annoyed." Instead, stress placement, vocal sighs, and qualifying phrases distinguish exasperated frustration from dismissive rejection or cautious optimism.',
      },
      vocab: [
        {
          en: 'exasperated',
          ipa: '/ɪɡˈzæs.pə.reɪ.t̬ɪd/',
          vi: 'bực bội đến mức phát ngán, mất kiên nhẫn (vì sự việc lặp đi lặp lại)',
          example: 'Her flat sigh sounded genuinely exasperated after the third software rollback in a week.',
          exampleVi: 'Tiếng thở dài đều đều của cô ấy nghe thực sự phát ngán sau lần thứ ba phải hoàn tác phần mềm trong một tuần.',
        },
        {
          en: 'cautiously optimistic',
          ipa: '/ˈkɔː.ʃəs.li ˌɑːp.təˈmɪs.tɪk/',
          vi: 'lạc quan một cách thận trọng, có hy vọng nhưng vẫn giữ phòng bị',
          example: 'The curator felt cautiously optimistic that autumn ticket sales would cover restoration costs.',
          exampleVi: 'Người giám tuyển giữ thái độ lạc quan thận trọng rằng doanh thu vé mùa thu sẽ đủ trang trải chi phí trùng tu.',
        },
        {
          en: 'dismissive',
          ipa: '/dɪsˈmɪs.ɪv/',
          vi: 'gạt bỏ coi thường, cho rằng điều gì đó không đáng bận tâm',
          example: 'He waved off community noise complaints in a noticeably dismissive tone.',
          exampleVi: 'Ông ta gạt phắt những phàn nàn về tiếng ồn của cư dân bằng giọng điệu coi thường thấy rõ.',
        },
        {
          en: 'resigned',
          ipa: '/rɪˈzaɪnd/',
          vi: 'cam chịu, chấp nhận một thực tế bất lợi vì biết không thể thay đổi',
          example: 'Commuters sounded quietly resigned to another winter of weekend track closures.',
          exampleVi: 'Người đi làm nghe có vẻ lặng lẽ cam chịu thêm một mùa đông đóng tuyến đường sắt cuối tuần.',
        },
      ],
      patterns: [
        {
          en: 'Rather than sounding [dismissive] or [resigned], the director remained [cautiously optimistic] despite feeling [exasperated] by delays.',
          vi: 'Thay vì tỏ ra [gạt bỏ] hay [cam chịu], vị giám đốc vẫn giữ thái độ [lạc quan thận trọng] dù cảm thấy [phát ngán] vì các đợt trì hoãn.',
        },
      ],
      pronunciation: [
        {
          sound: 'exasperated /ɪɡˈzæs.pə.reɪ.t̬ɪd/ · resigned /rɪˈzaɪnd/',
          ipa: '/ɪɡˈzæs.pə.reɪ.t̬ɪd · rɪˈzaɪnd/',
          tip: {
            vi: 'Nhấn âm ZAS trong "exasperated" và âm ZAIN trong "resigned" (âm "g" câm).',
            en: 'Stress ZAS in "exasperated" and ZAIN in "resigned" (silent "g").',
          },
          example: 'exasperated · cautiously optimistic · dismissive · resigned',
        },
      ],
      audioLines: [
        'When a C1 listening prompt asks about speaker attitude, ignore single isolated adjectives.',
        'Listen to how a speaker delivers "Well, we’ll just have to live with it"—often signaling a resigned mood.',
        'By contrast, sharp pauses around "that’s hardly worth debating" expose a dismissive attitude.',
        'Meanwhile, phrases like "early signs are encouraging, though hurdles remain" point to cautiously optimistic.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thử đọc cùng một câu "I suppose we can try again Monday" với 2 sắc thái: resigned và cautiously optimistic.',
          en: 'Listen and speak "I suppose we can try again Monday" in two contrasting tones: resigned vs. cautiously optimistic.',
        },
      ],
      voicePromptEn: 'Though exasperated by repeated delays, she sounded cautiously optimistic rather than dismissive or resigned.',
      voicePromptVi: 'Dù phát ngán vì những lần trì hoãn lặp lại, giọng cô ấy vẫn lạc quan thận trọng chứ không hề gạt bỏ hay cam chịu.',
      nextDayTeaser: {
        vi: 'Ngày 2: Bắt bài chi tiết bẫy (Distractors) & Màn tự sửa lời kinh điển trong đề thi!',
        en: 'Day 2: Spotting classic C1 exam distractors & self-correction traps!',
      },
    },
    {
      dayNumber: 2,
      slug: 'spotting-exam-distractors-self-corrections',
      title: {
        vi: 'Né bẫy chi tiết (Distractors) & Cú bẻ lái tự đính chính',
        en: 'Spotting Classic Exam Distractors & Self-Corrections',
      },
      subtitle: {
        vi: 'distractor, backtrack, qualify, mislead',
        en: 'Never lock in the first keyword you hear in C1 audio',
      },
      goal: {
        vi: 'Nhận diện kịp thời khi người nói tự rút lại ý vừa nêu (backtrack) hoặc thu hẹp phạm vi phát biểu (qualify) để tránh chọn nhầm phương án bẫy.',
        en: 'Catch mid-sentence self-corrections, backtracks, and qualifiers so exam distractors never mislead you.',
      },
      intro: {
        vi: 'Bẫy kinh điển nhất trong đề Nghe C1 là đưa ra một thông tin nghe y hệt đáp án A ở giây thứ 5, rồi đến giây thứ 12 người nói lại tự đính chính ("Actually, on second thought..."). Nếu bạn vội khoanh ngay lúc nghe từ khóa đầu tiên, bạn sẽ dính bẫy distractor!',
        en: 'C1 exam writers love planting an attractive distractor in second five, only for the speaker to backtrack or qualify that statement in second twelve. Wait until the speaker finishes the entire thought before locking your answer.',
      },
      vocab: [
        {
          en: 'distractor',
          ipa: '/dɪˈstræk.tɚ/',
          vi: 'phương án gây nhiễu / chi tiết bẫy được cài vào để đánh lừa thí sinh',
          example: 'Every incorrect multiple-choice option acts as a carefully crafted distractor echoing exact audio words.',
          exampleVi: 'Mỗi phương án sai trong bài trắc nghiệm đóng vai trò chi tiết bẫy tinh vi lặp lại đúng từ vừa nghe trong băng.',
        },
        {
          en: 'backtrack',
          ipa: '/ˈbæk.træk/',
          vi: 'rút lại lời vừa nói, quay xe đính chính ngược lại ý ban đầu',
          example: 'Speakers often propose a Tuesday venue before quickly backtracking to confirm Thursday instead.',
          exampleVi: 'Người nói thường nhắc địa điểm vào thứ Ba rồi nhanh chóng quay xe xác nhận chuyển sang thứ Năm.',
        },
        {
          en: 'qualify',
          ipa: '/ˈkwɑː.lə.faɪ/',
          vi: 'bổ sung điều kiện giới hạn, làm rõ để phát biểu không bị quá tuyệt đối',
          example: 'Notice how the researcher qualifies her enthusiasm by noting the battery fails below freezing.',
          exampleVi: 'Hãy để ý cách nhà nghiên cứu giới hạn lại sự hào hứng khi lưu ý pin sụt nhanh dưới nhiệt độ đóng băng.',
        },
        {
          en: 'mislead',
          ipa: '/ˌmɪsˈliːd/',
          vi: 'dẫn dắt sai hướng, đánh lạc hướng người nghe',
          example: 'Matching isolated nouns without tracking negation will almost always mislead test takers.',
          exampleVi: 'Khớp danh từ đơn lẻ mà không theo dõi từ phủ định hầu như luôn đánh lạc hướng thí sinh.',
        },
      ],
      patterns: [
        {
          en: 'That initial figure is a [distractor] designed to [mislead] listeners before the speaker [backtracks] and [qualifies] the real outcome.',
          vi: 'Con số ban đầu đó là [chi tiết bẫy] nhằm [đánh lạc hướng] người nghe trước khi diễn giả [quay xe đính chính] và [giới hạn] kết quả thật.',
        },
      ],
      pronunciation: [
        {
          sound: 'distractor /dɪˈstræk.tɚ/ · qualify /ˈkwɑː.lə.faɪ/',
          ipa: '/dɪˈstræk.tɚ · ˈkwɑː.lə.faɪ/',
          tip: {
            vi: 'Nhấn âm STRAC trong "distractor" và KWOL trong "qualify".',
            en: 'Stress STRAC in "distractor" and KWOL in "qualify".',
          },
          example: 'distractor · backtrack · qualify · mislead',
        },
      ],
      audioLines: [
        'Exam audio rarely hands you the answer cleanly on the first noun.',
        'A speaker might praise a solar roof grant, only to backtrack with "wait, that expired last spring."',
        'Even subtler, they may qualify a promising result by restricting it strictly to coastal climates.',
        'Treat every early keyword match as a possible distractor until the sentence lands.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 3 đoạn bẫy chuẩn đề C1, giải quyết 3 câu hỏi nhận diện chi tiết thật và giải thích đâu là câu bẫy.',
          en: 'Listen to 3 C1-style trap clips, complete the 3-item quiz, and identify each planted distractor.',
        },
      ],
      voicePromptEn: 'Early keywords often serve as distractors that mislead listeners who miss how speakers backtrack or qualify.',
      voicePromptVi: 'Các từ khóa xuất hiện sớm thường đóng vai trò chi tiết bẫy đánh lạc hướng người nghe bỏ sót đoạn người nói tự rút lời hay giới hạn điều kiện.',
      nextDayTeaser: {
        vi: 'Ngày 3: Theo dõi đồng thuận & bất đồng kín đáo trong hội thoại nhiều người!',
        en: 'Day 3: Tracking agreement & subtle disagreement in multi-speaker panels!',
      },
      listeningQuiz: {
        instruction: {
          vi: 'Nghe kỹ các đoạn trích có cài bẫy tự đính chính chuẩn C1 và chọn đáp án đúng thật sự.',
          en: 'Listen carefully to each C1 clip containing self-correction traps and choose the true answer.',
        },
        items: [
          {
            id: 'w401-d2-q1',
            audioText: 'We initially booked the West Hall for Friday’s symposium, though once registrations doubled we switched to the Riverside Auditorium—actually, scratch that, Riverside lost power, so we’re holding it in West Hall after all.',
            question: {
              vi: 'Cuối cùng hội thảo thứ Sáu sẽ diễn ra ở đâu?',
              en: 'Where will Friday’s symposium ultimately take place?',
            },
            options: [
              'At the Riverside Auditorium due to doubled registrations',
              'At the West Hall after Riverside experienced a power issue',
              'Online only until Riverside power is restored',
              'At an external hotel ballroom booked on Thursday',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Riverside Auditorium chỉ là chi tiết bẫy giữa câu ("scratch that, Riverside lost power")—địa điểm chốt cuối cùng vẫn quay lại West Hall.',
              en: 'Riverside Auditorium is a mid-sentence distractor; the speaker backtracks due to a power outage and confirms West Hall.',
            },
          },
          {
            id: 'w401-d2-q2',
            audioText: 'Investors assumed our drop in foot traffic stemmed from new roadworks outside—to be fair, the scaffolding was an eyesore—yet once commuters returned, sales stayed flat because rival kiosks undercut our lunch prices.',
            question: {
              vi: 'Theo người nói, nguyên nhân thật sự khiến doanh số đi ngang là gì?',
              en: 'According to the speaker, what truly kept sales flat?',
            },
            options: [
              'Disruptive roadworks and ugly scaffolding outside the shop',
              'Lower lunch prices offered by competing kiosks',
              'A permanent decline in morning commuter numbers',
              'Negative reviews from local investors',
            ],
            correctIndex: 1,
            explanation: {
              vi: 'Thi công đường và giàn giáo chỉ là yếu tố thừa nhận phụ ("to be fair"); nguyên nhân thật là các quầy đối thủ bán bữa trưa rẻ hơn.',
              en: 'Roadworks are acknowledged as a distractor; rival kiosks undercutting lunch prices kept sales flat.',
            },
          },
          {
            id: 'w401-d2-q3',
            audioText: 'On paper the urban tree-planting grant looks transformational, and I’d love to celebrate it unreservedly—provided municipalities actually fund five years of watering, since saplings routinely perish in summer without it.',
            question: {
              vi: 'Thái độ của người nói về gói tài trợ trồng cây đô thị là gì?',
              en: 'What is the speaker’s stance toward the urban tree-planting grant?',
            },
            options: [
              'Unreserved enthusiasm for an already proven triumph',
              'Complete dismissal of tree planting in hot cities',
              'Conditional support dependent on multi-year watering budgets',
              'Anger that municipalities refused to apply for the grant',
            ],
            correctIndex: 2,
            explanation: {
              vi: 'Người nói thu hẹp sự ủng hộ bằng điều kiện ("provided municipalities actually fund five years of watering"), tránh bẫy từ "transformational" ở đầu câu.',
              en: 'The speaker qualifies early praise with a crucial condition: five-year watering budgets are essential.',
            },
          },
        ],
      },
    },
    {
      dayNumber: 3,
      slug: 'tracking-agreement-disagreement-panels',
      title: {
        vi: 'Theo dõi đồng thuận & Bất đồng kín đáo trong thảo luận nhóm',
        en: 'Tracking Agreement & Subtle Disagreement in Panels',
      },
      subtitle: {
        vi: 'reluctant, concur, reservation, divergence',
        en: 'Know exactly what two speakers actually agree on',
      },
      goal: {
        vi: 'Phân biệt chính xác điểm đồng thuận chung (concur) với sự dè dặt kín đáo (reservation) hoặc tách hướng quan điểm (divergence) giữa hai diễn giả.',
        en: 'Pinpoint exactly where two speakers concur versus where polite reservations signal quiet divergence.',
      },
      intro: {
        vi: 'Trong phần Nghe đối thoại học thuật (như Part 3), câu hỏi hay hỏi nhất là: "Hai người cùng đồng ý điều gì?" Bẫy nằm ở chỗ người B mở đầu bằng "I see what you mean" (nghe tưởng đồng ý!), nhưng ngay sau đó lại rẽ nhánh bất đồng.',
        en: 'Multi-speaker C1 items constantly ask, "What do both speakers agree on?" Beware of polite openings like "I see your point" that mask genuine divergence two seconds later.',
      },
      vocab: [
        {
          en: 'reluctant',
          ipa: '/rɪˈlʌk.tənt/',
          vi: 'miễn cưỡng, chần chừ không muốn làm hoặc chưa sẵn sàng đồng ý',
          example: 'Both curators remained reluctant to lend fragile manuscripts for the summer tour.',
          exampleVi: 'Cả hai người giám tuyển đều miễn cưỡng chưa muốn cho mượn bản thảo mong manh cho chuyến triển lãm mùa hè.',
        },
        {
          en: 'concur',
          ipa: '/kənˈkɝː/',
          vi: 'đồng tình, nhất trí (thường dùng trong ngữ cảnh trang trọng, học thuật)',
          example: 'While their methods differed, both reviewers concurred that the baseline sample was flawed.',
          exampleVi: 'Dù phương pháp khác nhau, cả hai nhà phản biện đều nhất trí rằng mẫu gốc có sai sót.',
        },
        {
          en: 'reservation',
          ipa: '/ˌrez.ɚˈveɪ.ʃən/',
          vi: 'sự dè dặt, điểm băn khoăn chưa hoàn toàn yên tâm',
          example: 'She backed the curriculum overhaul with one major reservation about teacher workload.',
          exampleVi: 'Bà ủng hộ cải tổ chương trình học kèm một băn khoăn lớn về khối lượng công việc của giáo viên.',
        },
        {
          en: 'divergence',
          ipa: '/daɪˈvɝː.dʒəns/',
          vi: 'sự phân kỳ, rẽ nhánh khác biệt rõ về quan điểm giữa các bên',
          example: 'A stark divergence emerged over whether subsidies should favor rural rail or electric buses.',
          exampleVi: 'Sự phân kỳ quan điểm rõ rệt xuất hiện về việc trợ cấp nên ưu tiên đường sắt nông thôn hay xe buýt điện.',
        },
      ],
      patterns: [
        {
          en: 'Both panelists [concur] on the diagnosis, yet a clear [divergence] appears as soon as one voices [reservations] and seems [reluctant] to fund pilots.',
          vi: 'Cả hai diễn giả [nhất trí] về chẩn đoán, nhưng [sự phân kỳ] lộ rõ ngay khi một người nêu [băn khoăn] và tỏ ra [miễn cưỡng] cấp vốn thí điểm.',
        },
      ],
      pronunciation: [
        {
          sound: 'concur /kənˈkɝː/ · divergence /daɪˈvɝː.dʒəns/',
          ipa: '/kənˈkɝː · daɪˈvɝː.dʒəns/',
          tip: {
            vi: 'Nhấn âm KUR trong "concur" và VERJ trong "divergence".',
            en: 'Stress KUR in "concur" and VERJ in "divergence".',
          },
          example: 'reluctant · concur · reservation · divergence',
        },
      ],
      audioLines: [
        'In C1 panel discussions, polite back-channeling like "fair enough" rarely signals full agreement.',
        'Both speakers may concur that museum attendance dropped, yet diverge sharply on ticket pricing.',
        'Notice phrases like "my only reservation is..." which reveal why one partner stays reluctant.',
        'Always track each speaker separately so you never attribute one person’s enthusiasm to both.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và phân biệt 2 cụm từ: "I see where you’re coming from, though..." vs. "You’re spot on there."',
          en: 'Listen and explain the difference between "I see where you’re coming from, though..." and "You’re spot on there."',
        },
      ],
      voicePromptEn: 'While both speakers concur on the timeline flaw, sharp divergence emerges once she voices reservations about cost.',
      voicePromptVi: 'Dù cả hai người nói nhất trí về lỗi tiến độ, sự phân kỳ rõ rệt xuất hiện ngay khi cô ấy nêu băn khoăn về chi phí.',
      nextDayTeaser: {
        vi: 'Ngày 4: Bắt mạch bài giảng học thuật nhanh & Tránh bẫy chép nguyên văn!',
        en: 'Day 4: Decoding rapid academic lectures & paraphrase traps!',
      },
    },
    {
      dayNumber: 4,
      slug: 'academic-lectures-signposting-paraphrase-traps',
      title: {
        vi: 'Nghe bài giảng học thuật nhanh & Bẫy từ khóa nguyên văn',
        en: 'Decoding Rapid Academic Lectures & Signposting Traps',
      },
      subtitle: {
        vi: 'digression, verbatim, paraphrase, caveat',
        en: 'Track lecture structure and reject verbatim word-matching',
      },
      goal: {
        vi: 'Bỏ qua các đoạn kể chuyện ngoài lề (digression) trong bài giảng dài và tìm đáp án dựa trên diễn giải đồng nghĩa (paraphrase) thay vì bắt từ nguyên văn.',
        en: 'Filter out lecturer digressions and match answers by concept paraphrase rather than verbatim word traps.',
      },
      intro: {
        vi: 'Trong bài giảng dài C1 (IELTS Section 4 / TOEFL / CAE Part 2), giảng viên rất hay kể một mẩu chuyện bên lề (digression) làm thí sinh rối nhịp, đồng thời đáp án đúng hầu như luôn được diễn đạt lại bằng từ đồng nghĩa (paraphrase) chứ không lặp y nguyên từ trong băng (verbatim).',
        en: 'Rapid academic lectures often weave in entertaining digressions that hide key points, while correct exam answers rely on smart paraphrase rather than repeating verbatim phrases from the audio.',
      },
      vocab: [
        {
          en: 'digression',
          ipa: '/daɪˈɡreʃ.ən/',
          vi: 'đoạn nói lạc sang chuyện bên lề không phải trọng tâm chính của bài giảng',
          example: 'Do not panic during a lecturer’s humorous digression; wait for "anyway, returning to..."',
          exampleVi: 'Đừng hoảng khi giảng viên nói lạc sang chuyện vui bên lề; hãy đợi tín hiệu "dù sao thì, quay lại..."',
        },
        {
          en: 'verbatim',
          ipa: '/vɝːˈbeɪ.t̬əm/',
          vi: 'nguyên văn từng chữ một, không thay đổi diễn đạt',
          example: 'Options lifted verbatim from the recording often twist the speaker’s actual relationship.',
          exampleVi: 'Các lựa chọn bê nguyên văn từ file nghe thường bóp méo mối quan hệ ý thật của người nói.',
        },
        {
          en: 'paraphrase',
          ipa: '/ˈper.ə.freɪz/',
          vi: 'diễn giải lại bằng từ ngữ khác mà vẫn giữ nguyên ý nghĩa cốt lõi',
          example: 'Hearing "ran out of funding" and matching "financial shortfall" tests agile paraphrase recognition.',
          exampleVi: 'Nghe thấy "cạn nguồn vốn" và chọn đúng "thiếu hụt tài chính" chính là bài kiểm tra nhận diện diễn giải đồng nghĩa.',
        },
        {
          en: 'caveat',
          ipa: '/ˈkæv.i.æt/',
          vi: 'lời lưu ý giới hạn phạm vi kết luận nghiên cứu',
          example: 'Every strong science lecture concludes with a caveat about small sample size or regional limits.',
          exampleVi: 'Mọi bài giảng khoa học chặt chẽ đều kết bằng một lưu ý giới hạn về cỡ mẫu nhỏ hoặc phạm vi khu vực.',
        },
      ],
      patterns: [
        {
          en: 'Filter out the mid-lecture [digression], ignore [verbatim] echoes, and match the [paraphrase] alongside the final [caveat].',
          vi: 'Hãy lọc bỏ đoạn [lạc đề bên lề] giữa bài, bỏ qua các câu lặp [nguyên văn] và khớp phần [diễn giải đồng nghĩa] cùng [lưu ý giới hạn] cuối bài.',
        },
      ],
      pronunciation: [
        {
          sound: 'digression /daɪˈɡreʃ.ən/ · verbatim /vɝːˈbeɪ.t̬əm/',
          ipa: '/daɪˈɡreʃ.ən · vɝːˈbeɪ.t̬əm/',
          tip: {
            vi: 'Nhấn âm GRESH trong "digression" và BAY trong "verbatim".',
            en: 'Stress GRESH in "digression" and BAY in "verbatim".',
          },
          example: 'digression · verbatim · paraphrase · caveat',
        },
      ],
      audioLines: [
        'Academic lecturers rarely read bullet points like robots; they weave in personal digressions.',
        'Treat phrases like "which reminds me of a funny conference in Oslo" as a pause to stay patient.',
        'When the professor returns to the core mechanism, expect the exam question to paraphrase her point.',
        'Beware options repeating verbatim buzzwords from a caveat or discarded theory.',
      ],
      missionSteps: [
        {
          vi: 'Nghe 4 câu mẫu và thử chuyển câu "The experiment failed due to equipment corrosion" thành 2 cách paraphrase chuẩn C1.',
          en: 'Listen and orally produce two C1 paraphrases for "The experiment failed due to equipment corrosion."',
        },
      ],
      voicePromptEn: 'Skipping the lecturer’s brief digression and distrusting verbatim echoes helps you catch the true paraphrase and caveat.',
      voicePromptVi: 'Bỏ qua đoạn nói bên lề ngắn của giảng viên và cảnh giác với các từ lặp nguyên văn giúp bạn bắt đúng diễn giải đồng nghĩa và lưu ý giới hạn.',
      nextDayTeaser: {
        vi: 'Ngày 5: Tổng hợp Thái độ + Chi tiết + Kết luận ngầm trong bài thi Nghe C1!',
        en: 'Day 5: Integrating attitude, detail & implied conclusion at C1!',
      },
    },
    {
      dayNumber: 5,
      slug: 'integrating-attitude-detail-implied-conclusion',
      title: {
        vi: 'Tổng hợp Nghe C1: Kết nối Thái độ, Chi tiết & Kết luận ngầm',
        en: 'Integrating Attitude, Detail & Implied Conclusion',
      },
      subtitle: {
        vi: 'imply, disillusioned, vindicated, tentative',
        en: 'Synthesize full-length C1 listening passages under exam rules',
      },
      goal: {
        vi: 'Kết nối diễn biến cảm xúc của nhân vật (từ vỡ mộng đến được minh oan hay dè dặt) với chi tiết xác thực để chọn đúng kết luận ngầm.',
        en: 'Integrate emotional arcs—disillusioned, vindicated, or tentative—with verified facts to deduce implied conclusions.',
      },
      intro: {
        vi: 'Ở các bài Nghe C1 dài 3–4 phút, thái độ người nói có thể chuyển biến từ đầu đến cuối đoạn băng: từng vỡ mộng (disillusioned) ở dự án cũ, rồi thấy mình được minh oan (vindicated) khi cảnh báo thành sự thật, nhưng vẫn giữ kết luận dè dặt (tentative).',
        en: 'In 3-to-4-minute C1 audio extracts, a speaker’s arc evolves: once disillusioned by an earlier venture, later vindicated when warnings come true, yet wisely keeping forecasts tentative.',
      },
      vocab: [
        {
          en: 'imply',
          ipa: '/ɪmˈplaɪ/',
          vi: 'ngụ ý, ám chỉ điều muốn nói mà không phát biểu trực diện',
          example: 'By praising the interns while ignoring senior management, he clearly implied where accountability lay.',
          exampleVi: 'Bằng việc khen thực tập sinh mà phớt lờ ban lãnh đạo cấp cao, anh ấy ngụ ý rõ trách nhiệm thuộc về ai.',
        },
        {
          en: 'disillusioned',
          ipa: '/ˌdɪs.ɪˈluː.ʒənd/',
          vi: 'vỡ mộng, mất niềm tin sau khi kỳ vọng ban đầu sụp đổ',
          example: 'Many volunteers grew disillusioned once quarterly targets eclipsed local community needs.',
          exampleVi: 'Nhiều tình nguyện viên trở nên vỡ mộng khi các chỉ tiêu quý lấn át nhu cầu thực của cộng đồng địa phương.',
        },
        {
          en: 'vindicated',
          ipa: '/ˈvɪn.də.keɪ.t̬ɪd/',
          vi: 'được minh oan, được chứng minh là đã đúng sau thời gian bị nghi ngờ',
          example: 'The urbanist felt quietly vindicated when wider bike lanes cut delivery congestion in half.',
          exampleVi: 'Nhà quy hoạch đô thị cảm thấy được minh oan lặng lẽ khi làn xe đạp rộng hơn giúp giảm một nửa tắc nghẽn giao hàng.',
        },
        {
          en: 'tentative',
          ipa: '/ˈten.tə.tɪv/',
          vi: 'dè dặt, mang tính thăm dò tạm thời chưa chốt chắc chắn',
          example: 'Because winter storms skewed traffic counts, analysts offered only tentative recovery estimates.',
          exampleVi: 'Do bão tuyết làm lệch số đếm lưu lượng, giới phân tích chỉ đưa ra ước tính phục hồi mang tính thăm dò.',
        },
      ],
      patterns: [
        {
          en: 'Though once [disillusioned] by critics, the engineer now feels [vindicated], yet still [implies] only [tentative] optimism for next year.',
          vi: 'Dù từng [vỡ mộng] vì chỉ trích, kỹ sư này nay thấy [được minh oan], song vẫn [ngụ ý] sự lạc quan [thăm dò] cho năm tới.',
        },
      ],
      pronunciation: [
        {
          sound: 'disillusioned /ˌdɪs.ɪˈluː.ʒənd/ · vindicated /ˈvɪn.də.keɪ.t̬ɪd/',
          ipa: '/ˌdɪs.ɪˈluː.ʒənd · ˈvɪn.də.keɪ.t̬ɪd/',
          tip: {
            vi: 'Nhấn âm LOO trong "disillusioned" với âm /ʒ/ và VIN trong "vindicated".',
            en: 'Stress LOO in "disillusioned" (/ʒ/) and VIN in "vindicated".',
          },
          example: 'imply · disillusioned · vindicated · tentative',
        },
      ],
      audioLines: [
        'Great C1 listeners track how a speaker’s emotion shifts across beginning, middle, and close.',
        'Someone may sound disillusioned describing early setbacks, yet brighten once field data arrives.',
        'Watch for subtle satisfaction showing they feel vindicated without boasting openly.',
        'Even then, balanced experts imply only tentative conclusions until multi-year audits finish.',
      ],
      missionSteps: [
        {
          vi: 'Thu âm 45 giây tóm tắt quy trình 3 bước nghe hiểu bài C1: bắt giọng thái độ, né bẫy tự đính chính, khớp ý diễn giải.',
          en: 'Record a 45-second summary of your 3-step C1 listening strategy: prosody check, backtrack alert, and paraphrase match.',
        },
      ],
      voicePromptEn: 'Once disillusioned by skepticism, the researcher feels vindicated today yet implies only tentative predictions.',
      voicePromptVi: 'Từng vỡ mộng vì sự hoài nghi, nhà nghiên cứu hôm nay thấy được minh oan nhưng vẫn chỉ ngụ ý những dự báo mang tính thăm dò.',
      nextDayTeaser: {
        vi: 'Ngày 6: Speed Drill 8 giây loại đáp án bẫy & chốt thái độ tức thì!',
        en: 'Day 6: 8-second Speed Drill on distractor elimination & attitude calls!',
      },
    },
    {
      dayNumber: 6,
      slug: 'week401-listening-trap-speed-drill',
      title: {
        vi: 'Phản xạ nhanh: Loại trừ bẫy & Gọi tên thái độ trong 8 giây',
        en: 'Speed Drill: Instant Attitude & Distractor Elimination',
      },
      subtitle: {
        vi: 'cue, negate, shift, discern',
        en: 'Diagnose why wrong options fail before the next clip starts',
      },
      goal: {
        vi: 'Luyện phản xạ giải mã nhanh tín hiệu ngữ điệu (cue), phủ định ẩn (negate) và cú chuyển hướng ý (shift) trong tích tắc giữa hai câu hỏi thi Nghe.',
        en: 'Train split-second recognition of vocal cues, hidden negations, and mid-sentence shifts between exam clips.',
      },
      intro: {
        vi: 'Trong phòng thi Nghe thật, bạn chỉ có vài giây nghỉ giữa các câu để gạch bỏ đáp án sai. Speed Drill Tuần 401 rèn bạn phát hiện ngay tín hiệu chuyển ý (cue), từ phủ định khéo (negate) và tách bạch ý thật (discern).',
        en: 'Between live exam audio tracks, you have seconds to cross out bad options. Week 401 Speed Drill sharpens instant detection of prosodic cues, subtle negations, and topic shifts.',
      },
      vocab: [
        {
          en: 'cue',
          ipa: '/kjuː/',
          vi: 'tín hiệu báo hiệu (một từ nối hoặc biến đổi giọng điệu báo sắp có thông tin quan trọng)',
          example: 'A sharp drop in pitch often serves as an acoustic cue that a speaker is being ironic.',
          exampleVi: 'Sự hạ cao độ đột ngột thường là tín hiệu âm thanh báo hiệu người nói đang mỉa mai.',
        },
        {
          en: 'negate',
          ipa: '/nɪˈɡeɪt/',
          vi: 'phủ định, vô hiệu hóa giá trị hoặc ý nghĩa của điều vừa nêu trước đó',
          example: 'Words like "scarcely" or "seldom" quietly negate a positive adjective right beside them.',
          exampleVi: 'Những từ như "hầu như không" hay "hiếm khi" âm thầm phủ định tính từ tích cực đứng ngay cạnh nó.',
        },
        {
          en: 'shift',
          ipa: '/ʃɪft/',
          vi: 'chuyển hướng đột ngột về thái độ, thời gian hoặc quyết định',
          example: 'Missing a brief "mind you" makes you miss the whole conversational shift.',
          exampleVi: 'Bỏ lỡ cụm ngắn "nhưng mà nhớ nhé" sẽ khiến bạn lỡ cả cú chuyển hướng hội thoại.',
        },
        {
          en: 'discern',
          ipa: '/dɪˈsɝːn/',
          vi: 'nhận biết tinh tường, phân biệt rõ chi tiết ẩn khó thấy',
          example: 'Trained candidates quickly discern genuine regret from rehearsed corporate apology.',
          exampleVi: 'Thí sinh được luyện tốt nhanh chóng nhận biết sự hối tiếc thật khác với lời xin lỗi thuộc lòng của doanh nghiệp.',
        },
      ],
      patterns: [
        {
          en: 'Catching that brief vocal [cue] helps you [discern] how "hardly" [negates] the praise and signals a clear [shift].',
          vi: 'Bắt được [tín hiệu] giọng nói ngắn đó giúp bạn [nhận biết] cách từ "hardly" [phủ định] lời khen và báo hiệu cú [chuyển hướng] rõ rệt.',
        },
      ],
      pronunciation: [
        {
          sound: 'negate /nɪˈɡeɪt/ · discern /dɪˈsɝːn/',
          ipa: '/nɪˈɡeɪt · dɪˈsɝːn/',
          tip: {
            vi: 'Nhấn âm GATE trong "negate" và SERN trong "discern" (âm "c" đọc /s/).',
            en: 'Stress GATE in "negate" and SERN in "discern" (soft /s/).',
          },
          example: 'cue · negate · shift · discern',
        },
      ],
      audioLines: [
        'Between audio questions, fast elimination saves you from second-guessing.',
        'Train your ear for quiet adverbs like "hardly" or "barely" that negate enthusiastic nouns.',
        'Whenever you hear "having said that" as a cue, expect an immediate shift in stance.',
        'Soon you will discern planted distractors before the sentence even finishes.',
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 3 câu Speed Drill phản xạ đề Nghe C1 trong 8 giây/câu.',
          en: 'Complete all 3 C1 listening Speed Drill prompts within 8 seconds each.',
        },
      ],
      voicePromptEn: 'Spotting each subtle cue helps you discern when a quiet adverb negates praise or triggers a shift.',
      voicePromptVi: 'Nhận ra từng tín hiệu tinh tế giúp bạn phân biệt khi nào một trạng từ nhẹ phủ định lời khen hoặc kích hoạt cú chuyển hướng.',
      nextDayTeaser: {
        vi: 'Ngày 7: Nhập vai tổng kết bài thi Nghe C1 cùng Huấn luyện viên luyện thi!',
        en: 'Day 7: C1 Listening Post-Exam Debrief Role-Play with your Coach!',
      },
      speedDrill: [
        {
          id: 'w401-sd1',
          promptEn: 'A speaker says "Sure, the layout looks sleek—for what little usability it actually offers." Identify the attitude in 8 seconds.',
          promptVi: 'Người nói bảo "Ừ thì bố cục trông bóng bẩy đấy—so với chút tính hữu dụng ít ỏi mà nó thực sự có." Gọi tên thái độ trong 8 giây.',
          sampleAnswerEn: 'The speaker is dismissive—the phrase "for what little" negates the opening compliment as a distractor.',
          sampleAnswerVi: 'Người nói đang có thái độ gạt bỏ coi thường—cụm "for what little" phủ định lời khen mở đầu vốn là chi tiết bẫy.',
          targetSeconds: 8,
        },
        {
          id: 'w401-sd2',
          promptEn: 'In a dialogue, Maya proposes June 12, Leo says "Wait, check the audit calendar," and both settle on June 19. What is June 12?',
          promptVi: 'Trong hội thoại, Maya đề xuất 12/6, Leo bảo "Khoan, xem lịch kiểm toán đã," rồi cả hai chốt 19/6. Ngày 12/6 là gì?',
          sampleAnswerEn: 'June 12 is a classic scheduling distractor, because Leo’s cue forces them to backtrack to June 19.',
          sampleAnswerVi: 'Ngày 12/6 là bẫy lịch trình điển hình, vì tín hiệu của Leo buộc cả hai quay xe chốt ngày 19/6.',
          targetSeconds: 8,
        },
        {
          id: 'w401-sd3',
          promptEn: 'Two reviewers both like a film’s score, yet clash sharply over the ending. How do you avoid an exam trap?',
          promptVi: 'Hai nhà phê bình đều thích nhạc phim, nhưng cãi nhau gắt về cái kết. Tránh bẫy đề thi thế nào?',
          sampleAnswerEn: 'Discern where they truly concur—on the music—and eliminate any option claiming agreement on the plot.',
          sampleAnswerVi: 'Phân biệt chính xác điểm họ thực sự nhất trí—về phần nhạc—và loại bỏ ngay đáp án nói họ đồng thuận về cốt truyện.',
          targetSeconds: 8,
        },
      ],
    },
    {
      dayNumber: 7,
      slug: 'week401-listening-exam-debrief-roleplay',
      title: {
        vi: 'Nhập vai: Tổng kết & Rút kinh nghiệm đề thi Nghe C1 cùng Huấn luyện viên',
        en: 'Role-Play: C1 Listening Post-Exam Debrief with Coach',
      },
      subtitle: {
        vi: 'stumble, trap, intonation, calibrate',
        en: '6-turn diagnostic debrief with C1 Exam Coach Hannah',
      },
      goal: {
        vi: 'Tổng kết toàn bộ chiến thuật nghe thái độ, né bẫy tự đính chính, theo dõi hội thoại nhiều người và đọc hiểu dài qua buổi mổ xẻ bài thi thử với Coach Hannah.',
        en: 'Review your mock C1 listening performance with Coach Hannah, diagnosing trap errors, intonation cues, and final calibration.',
      },
      intro: {
        vi: 'Bạn vừa làm xong bài thi thử Nghe C1 đạt 26/30 và đang ngồi cùng Huấn luyện viên Hannah để mổ xẻ 4 câu bị sẩy chân (stumble). Hãy giải thích chuẩn xác vì sao bạn dính bẫy (trap) và cách bạn hiệu chỉnh (calibrate) tai nghe cho kỳ thi thật!',
        en: 'You just finished a mock C1 listening paper scoring 26/30 and are debriefing those four missed items with Coach Hannah. Explain every trap you spotted and how you will calibrate for test day!',
      },
      vocab: [
        {
          en: 'stumble',
          ipa: '/ˈstʌm.bəl/',
          vi: 'vấp ngã, sẩy chân mất điểm ở một câu hoặc chặng khó',
          example: 'Even top scorers occasionally stumble on fast multi-speaker Part 3 attitude items.',
          exampleVi: 'Ngay cả thí sinh điểm cao thỉnh thoảng vẫn sẩy chân ở các câu hỏi thái độ nhiều người nói nhanh trong Part 3.',
        },
        {
          en: 'trap',
          ipa: '/træp/',
          vi: 'cái bẫy đề thi gài sẵn để dụ thí sinh chọn theo phản xạ máy móc',
          example: 'Highlighting repeated noun phrases is the oldest trap in C1 multiple-choice listening.',
          exampleVi: 'Bẫy lặp lại cụm danh từ y hệt là cái bẫy lâu đời nhất trong phần nghe trắc nghiệm C1.',
        },
        {
          en: 'intonation',
          ipa: '/ˌɪn.təˈneɪ.ʃən/',
          vi: 'ngữ điệu lên xuống giọng mang sắc thái cảm xúc và ý đồ giao tiếp',
          example: 'Tracking rising hesitation in intonation alerted me before the speaker changed her mind.',
          exampleVi: 'Theo dõi độ cao ngập ngừng trong ngữ điệu đã cảnh báo tôi ngay trước khi người nói đổi ý.',
        },
        {
          en: 'calibrate',
          ipa: '/ˈkæl.ə.breɪt/',
          vi: 'hiệu chỉnh lại chiến thuật hoặc nhịp phản xạ cho chuẩn xác hơn',
          example: 'Reviewing wrong answers helps calibrate your ear to subtle negative adverbs before exam day.',
          exampleVi: 'Xem lại các câu sai giúp hiệu chỉnh đôi tai nhạy bén hơn với trạng từ phủ định tinh tế trước ngày thi.',
        },
      ],
      patterns: [
        {
          en: 'When I [stumbled] on that [trap], I missed the rising [intonation] cue—so I need to [calibrate] my timing before locking answers.',
          vi: 'Khi tôi [sẩy chân] ở cái [bẫy] đó, tôi đã lỡ tín hiệu [ngữ điệu] đi lên—nên tôi cần [hiệu chỉnh] nhịp chốt đáp án.',
        },
      ],
      pronunciation: [
        {
          sound: 'intonation /ˌɪn.təˈneɪ.ʃən/ · calibrate /ˈkæl.ə.breɪt/',
          ipa: '/ˌɪn.təˈneɪ.ʃən · ˈkæl.ə.breɪt/',
          tip: {
            vi: 'Nhấn âm NAY trong "intonation" và CAL trong "calibrate".',
            en: 'Stress NAY in "intonation" and CAL in "calibrate".',
          },
          example: 'stumble · trap · intonation · calibrate',
        },
      ],
      audioLines: [
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'Nice jump to 26 out of 30! Which section caused you to stumble on those final four items?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Mostly Part 3—I locked in an early keyword distractor before noticing the speaker backtrack mid-sentence.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'Classic trap! And on question 17, why did "resigned" beat "exasperated" for the architect’s attitude?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'Her flat, quiet intonation showed calm acceptance rather than sharp frustration.',
        },
        {
          speaker: 'A',
          speakerLabel: 'Hannah',
          text: 'Spot on. How did you handle the professor’s funny tangent in the final lecture?',
        },
        {
          speaker: 'B',
          speakerLabel: 'You',
          text: 'I treated it as a harmless digression, ignored verbatim echoes, and calibrated my focus onto her paraphrased caveat.',
        },
      ],
      missionSteps: [
        {
          vi: 'Hoàn thành 6 lượt tổng kết đề thi cùng Coach Hannah và tự thu âm bản cam kết chiến lược 1 phút trước giờ thi C1.',
          en: 'Complete all 6 debrief turns with Coach Hannah and record a 1-minute pre-exam C1 listening game plan.',
        },
      ],
      voicePromptEn: 'Whenever I spot a verbatim trap or rising intonation cue, I calibrate my focus to catch backtracks and implied attitudes.',
      voicePromptVi: 'Mỗi khi phát hiện bẫy nguyên văn hoặc tín hiệu ngữ điệu đi lên, tôi hiệu chỉnh sự tập trung để bắt kịp cú quay xe và thái độ ngầm.',
      nextDayTeaser: {
        vi: 'Tuần 402: Luyện đề Đọc hiểu & Sử dụng ngôn ngữ C1 nâng cao (Use of English)!',
        en: 'Week 402: Advanced C1 Reading & Use of English Exam Sprint!',
      },
      rolePlay: {
        scenario: {
          vi: 'Buổi tổng kết bài thi thử Nghe C1 cùng Huấn luyện viên Hannah: phân tích 4 câu sẩy chân và hiệu chỉnh chiến thuật trước ngày thi.',
          en: 'Post-exam C1 listening debrief with Exam Coach Hannah: diagnose 4 missed items and calibrate strategy.',
        },
        partnerName: 'Hannah (C1 Exam Coach)',
        learnerRole: 'Thí sinh C1 (C1 Candidate)',
        lines: [
          {
            speaker: 'partner',
            en: 'Solid mock score—26 out of 30 puts you right in C1 territory! Still, where did you stumble on those four missed questions?',
            vi: 'Điểm thi thử chắc tay đấy—26/30 đưa bạn vào đúng vùng C1 rồi! Nhưng bạn đã sẩy chân ở bốn câu mất điểm nào?',
          },
          {
            speaker: 'learner',
            en: 'On two items I fell for a verbatim distractor trap, locking in the first option before hearing the speaker backtrack and qualify the timeline.',
            vi: 'Ở hai câu tôi dính bẫy chi tiết lặp nguyên văn, chốt phương án đầu tiên trước khi nghe thấy người nói quay xe đính chính và giới hạn mốc thời gian.',
            hint: {
              vi: 'Dùng "verbatim", "distractor", "trap", "backtrack" và "qualify".',
              en: 'Use "verbatim", "distractor", "trap", "backtrack", and "qualify".',
            },
          },
          {
            speaker: 'partner',
            en: 'Good self-awareness. What about item 17—why was the curator’s attitude "cautiously optimistic" rather than "dismissive"?',
            vi: 'Tự nhận diện tốt đấy. Còn câu 17—vì sao thái độ người giám tuyển là "lạc quan thận trọng" chứ không phải "gạt bỏ"?',
          },
          {
            speaker: 'learner',
            en: 'Her warm intonation paired with the hedge "early signs look promising, hurdles aside" ruled out dismissive disdain right away.',
            vi: 'Ngữ điệu ấm của bà đi kèm cụm rào đón "tín hiệu sớm khả quan, tạm gác trở ngại" đã loại bỏ ngay phương án coi thường.',
            hint: {
              vi: 'Dùng "intonation", "hedge" và "dismissive".',
              en: 'Use "intonation", "hedge", and "dismissive".',
            },
          },
          {
            speaker: 'partner',
            en: 'And in the panel dialogue, both speakers sounded polite—how will you avoid missing quiet disagreement next time?',
            vi: 'Còn trong hội thoại nhóm, cả hai diễn giả đều nói rất lịch sự—lần tới làm sao bạn không bỏ sót sự bất đồng kín đáo?',
          },
          {
            speaker: 'learner',
            en: 'I will listen for divergence cues like "my only reservation" and calibrate my notes to track where they genuinely concur versus diverge.',
            vi: 'Tôi sẽ nghe kỹ các tín hiệu phân kỳ như "băn khoăn duy nhất của tôi" và hiệu chỉnh ghi chú để tách rõ chỗ họ thực sự nhất trí với chỗ rẽ nhánh.',
            hint: {
              vi: 'Dùng "divergence", "cues", "reservation", "calibrate" và "concur".',
              en: 'Use "divergence", "cues", "reservation", "calibrate", and "concur".',
            },
          },
        ],
      },
    },
  ],
});

export const WEEKS_397_TO_401: LessonDay[] = [
  ...WEEK_397,
  ...WEEK_398,
  ...WEEK_399,
  ...WEEK_400,
  ...WEEK_401,
];
