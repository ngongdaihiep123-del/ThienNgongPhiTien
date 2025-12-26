/**
 * File đã được Việt hóa và tối ưu cho Game Text RPG (Era/Dungeon)
 * Định dạng dữ liệu: Gốc=Dịch (Ngăn cách bằng dấu |)
 */
class n {
    constructor() {
        this.map = new Map
    }
    addWord(n, t) {
        let {
            map: o
        } = this;
        for (const t of n) {
            const n = t.codePointAt(0),
                e = o.get(n);
            if (null == e) {
                const t = new Map;
                o.set(n, t), o = t
            } else o = e
        }
        o.trie_val = t
    }
    loadDict(n) {
        if ("string" == typeof n) {
            // Đã sửa dấu phân cách thành "=" để hỗ trợ tiếng Việt
            n = n.split("|");
            for (const t of n) {
                const [n, o] = t.split("="); 
                this.addWord(n, o)
            }
        } else
            for (let t of n) {
                const [n, o] = t;
                this.addWord(n, o)
            }
    }
    loadDictGroup(n) {
        n.forEach((n => {
            this.loadDict(n)
        }))
    }
    convert(n) {
        const t = this.map,
            o = n.length,
            e = [];
        let i;
        for (let l = 0; l < o;) {
            let a, r = t,
                c = 0;
            for (let t = l; t < o; ) {
                const o = n.codePointAt(t);
                t += o > 65535 ? 2 : 1;
                const e = r.get(o);
                if (void 0 === e) break;
                r = e, null != r.trie_val && (a = r.trie_val, c = t)
            }
            void 0 !== a ? (e.push(a), l = c) : (i = n.codePointAt(l), e.push(String.fromCodePoint(i)), l += i > 65535 ? 2 : 1)
        }
        return e.join("")
    }
}
const t = new n;

// DƯỚI ĐÂY LÀ PHẦN DỮ LIỆU TỪ ĐIỂN TRUNG = VIỆT (Đã dịch theo Lorebook của bạn)
// Không dịch phần bên trái dấu bằng (=)
t.loadDict("系统=Hệ thống|设置=Cài đặt|存档=Lưu game|读档=Tải game|返回=Quay lại|确认=Xác nhận|取消=Hủy bỏ|关闭=Đóng|开启=Mở|主菜单=Menu chính|菜单=Menu|选项=Tùy chọn|显示=Hiển thị|隐藏=Ẩn|帮助=Trợ giúp|退出=Thoát|继续=Tiếp tục|开始=Bắt đầu|结束=Kết thúc|自动=Tự động|跳过=Bỏ qua|记录=Kỷ lục|情报=Thông tin|回想=Hồi tưởng|图鉴=Thư viện|成就=Thành tựu|统计=Thống kê|版本=Phiên bản|作者=Tác giả|日期=Ngày|时间=Thời gian|天数=Số ngày|第=Thứ|年=Năm|月=Tháng|日=Ngày|时=Giờ|分=Phút|秒=Giây|回合=Lượt|周=Tuần|早晨=Sáng sớm|上午=Buổi sáng|中午=Buổi trưa|下午=Buổi chiều|晚上=Buổi tối|深夜=Đêm khuya|人物=Nhân vật|角色=Nhân vật|状态=Trạng thái|属性=Thuộc tính|能力=Năng lực|技能=Kỹ năng|天赋=Thiên phú|特质=Đặc chất|称号=Danh hiệu|职业=Nghề nghiệp|种族=Chủng tộc|等级=Cấp độ|经验=Kinh nghiệm|升级=Lên cấp|生命=Sinh mệnh|生命值=HP|体力=Thể lực|精力=Tinh lực|气力=Khí lực|魔力=Ma lực|法力=Pháp lực|能量=Năng lượng|力量=Sức mạnh|敏捷=Nhanh nhẹn|灵巧=Khéo léo|体质=Thể chất|耐力=Sức bền|智力=Trí lực|智慧=Trí tuệ|精神=Tinh thần|感知=Cảm tri|魅力=Mị lực|幸运=May mắn|攻击=Tấn công|防御=Phòng thủ|魔攻=Ma công|魔防=Ma phòng|命中=Chính xác|回避=Né tránh|暴击=Bạo kích|速度=Tốc độ|物品=Vật phẩm|道具=Đạo cụ|装备=Trang bị|武器=Vũ khí|防具=Phòng cụ|饰品=Trang sức|消耗品=Tiêu hao|素材=Nguyên liệu|任务=Nhiệm vụ|委托=Ủy thác|奖励=Phần thưởng|金钱=Tiền bạc|金币=Tiền vàng|银币=Tiền bạc|铜币=Tiền đồng|商店=Cửa hàng|购买=Mua|出售=Bán|交易=Giao dịch|仓库=Kho|背包=Túi đồ|使用=Sử dụng|丢弃=Vứt bỏ|移动=Di chuyển|位置=Vị trí|地点=Địa điểm|探索=Khám phá|休息=Nghỉ ngơi|睡觉=Ngủ|战斗=Chiến đấu|逃跑=Bỏ chạy|胜利=Chiến thắng|失败=Thất bại|死亡=Tử vong|复活=Hồi sinh|治疗=Trị liệu|好感=Hảo cảm|信赖=Tin tưởng|从属=Tùy tùng|奴隶=Nô lệ|支配=Chi phối|服从=Phục tùng|反抗=Phản kháng|快乐=Khoái lạc|痛苦=Đau đớn|恐惧=Sợ hãi|愤怒=Giận dữ|悲伤=Bi thương|绝望=Tuyệt vọng|兴奋=Hưng phấn|堕落=Đọa lạc|纯洁=Thuần khiết|处女=Xử nữ|非处=Phi xử|怀孕=Mang thai|生产=Sinh sản|父亲=Cha|母亲=Mẹ|孩子=Con cái|后宫=Hậu cung|恋人=Người yêu|夫妻=Vợ chồng|初次=Lần đầu|经验值=EXP|最大值=Max|最小值=Min|平均值=Trung bình|总计=Tổng cộng|女主角=Nữ Chính|物品栏=Kho Đồ|当前任务=Nhiệm Vụ Hiện Tại|身体状态=Trạng Thái Cơ Thể|核心属性=Thuộc Tính Cốt Lõi|职业数据=Dữ Liệu Nghề Nghiệp|钱包=Ví Tiền|积分=Tích Phân|白金币=Tiền Bạch Kim|名称=Tên|描述=Mô Tả|品质=Phẩm Chất|类型=Loại|战斗力=Lực Chiến|饥饿值=Giá Trị Đói|精力值=Giá Trị Tinh Lực|口=Miệng|眼=Mắt|耳=Tai|鼻=Mũi|手=Tay|脚=Chân|胸=Ngực|乳=Vú|阴=Âm|穴=Huyệt|茎=Dương vật|精=Tinh dịch|尿=Nước tiểu|便=Phân|液=Dịch|毛=Lông|发=Tóc|皮=Da|肉=Thịt|骨=Xương|血=Máu");

var Converter = t;
export {
    Converter
};
export default Converter;