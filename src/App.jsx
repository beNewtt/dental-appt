import { useState, useMemo, useEffect } from "react";

const initialAppointments = [
  { id: 1, visitDate: "2026-06-26", apptDate: "2026-06-30", time: "07:45", hn: "000339765", name: "ด.ช.ณกรณ์ ดีจิต", phone: "0997048146", lab: "", note: "Emer OC on 11 +/- dam construction & ลงดิว" },
  { id: 2, visitDate: "2026-06-23", apptDate: "2026-06-30", time: "08:00", hn: "000244987", name: "นางคนึงนิจ ต้นเยี่ยม", phone: "0956950841", lab: "-", note: "Sc ตาม plan ก่อนเริ่มยา bisphos" },
  { id: 3, visitDate: "2026-06-10", apptDate: "2026-06-30", time: "13:00", hn: "000033620", name: "นายลวน สนชาวไพร", phone: "0812874217", lab: "", note: "VPT on 16OD deep" },
  { id: 4, visitDate: "2026-02-04", apptDate: "2026-07-01", time: "13:00", hn: "000385129", name: "นางต้ม คู่ยวงค์", phone: "0834867131", lab: "", note: "F/U case TN - 3" },
  { id: 5, visitDate: "2026-06-11", apptDate: "2026-07-01", time: "13:15", hn: "000007172", name: "น.ส.แสงอรุณ ใจหมั้น", phone: "0626812071", lab: "", note: "Insert upper splint" },
  { id: 6, visitDate: "2026-06-18", apptDate: "2026-07-02", time: "07:45", hn: "000184255", name: "นายมณูเรือน กันทเนตร์", phone: "0857095042", lab: "PT(INR)", note: "Scaling ต่อ (Upper arch)" },
  { id: 7, visitDate: "2026-06-25", apptDate: "2026-07-02", time: "11:00", hn: "000249618", name: "นายเรงค์ศักดิ์ ช่างกิ้ม", phone: "0625239310", lab: "", note: "ตัดไหม 2 st area 36-37A" },
  { id: 8, visitDate: "2026-06-19", apptDate: "2026-07-03", time: "13:30", hn: "000265078", name: "นายทศพล อุดสร้อย", phone: "0631485433", lab: "", note: "F/u + ตัดไหม area 12-23" },
  { id: 9, visitDate: "2026-04-06", apptDate: "2026-07-06", time: "13:00", hn: "000088693", name: "นางจีราพรรณ แซ่จ่าว", phone: "0856259144", lab: "", note: "Recheck UTP" },
  { id: 10, visitDate: "2026-06-25", apptDate: "2026-07-06", time: "13:40", hn: "000084550", name: "นางคัว แซ่ย่าง", phone: "0932503725", lab: "", note: "recheck USD & LTP" },
  { id: 11, visitDate: "2026-06-25", apptDate: "2026-07-09", time: "08:00", hn: "000414753", name: "ด.ช.ปะกาสัต ทาดทาตี", phone: "28996262", lab: "", note: "อุดฟันตาม plan + นัดต่อเนื่อง" },
  { id: 12, visitDate: "2026-06-15", apptDate: "2026-07-09", time: "13:00", hn: "000065424", name: "น.ส.ศดิประภา กาดีบ", phone: "0936944526", lab: "", note: "Insert upper UTP" },
  { id: 13, visitDate: "2026-06-16", apptDate: "2026-07-13", time: "16:00", hn: "000395460", name: "นางมังเอิญ สุทธิประภา", phone: "0814888439", lab: "", note: "ทำฟันปลอม TP" },
  { id: 14, visitDate: "2026-06-22", apptDate: "2026-07-13", time: "17:30", hn: "000062262", name: "นายประเสริฐ ศรีชินะ", phone: "0871869763", lab: "", note: "U&LTP (prep rest/ final imp)" },
  { id: 15, visitDate: "2026-06-19", apptDate: "2026-07-14", time: "13:00", hn: "000260270", name: "นางเหมยออน แซ่เต้น", phone: "0640735721", lab: "", note: "ตรวจช่องปาก + F/u TMD" },
  { id: 16, visitDate: "2026-06-23", apptDate: "2026-07-15", time: "13:00", hn: "000090705", name: "นายบุญธรรม อุทธิยา", phone: "0829315934", lab: "", note: "อุด 24O" },
  { id: 17, visitDate: "2026-06-17", apptDate: "2026-07-16", time: "13:00", hn: "000214901", name: "นายมานะ เขจร", phone: "0987465869", lab: "", note: "FRC on tooth" },
  { id: 18, visitDate: "2026-05-20", apptDate: "2026-07-20", time: "13:00", hn: "000154386", name: "นางปิน แสงศรีจันทร์", phone: "0803376322", lab: "", note: "F/U - 16D +/- filling root caries" },
  { id: 19, visitDate: "2026-06-25", apptDate: "2026-07-21", time: "13:00", hn: "000351640", name: "น.ส.ศิริกานต์ วิด๊ะกุล", phone: "0997939110", lab: "", note: "insert Upper RPD" },
  { id: 20, visitDate: "2026-09-06", apptDate: "2026-07-23", time: "13:00", hn: "000039977", name: "นางจันทร์ ใจมูล", phone: "0831740416", lab: "", note: "F/u off splint 1 mo +/- scaling upper arch" },
  { id: 21, visitDate: "2026-05-27", apptDate: "2026-07-27", time: "13:00", hn: "000268967", name: "นางไหนกว่าง แซ่ลี", phone: "0616309817", lab: "", note: "f/u subluxation 11 12 21 + ScRP lower arch" },
  { id: 22, visitDate: "2026-06-19", apptDate: "2026-07-27", time: "17:00", hn: "000096862", name: "พ.ต.สุนแมะ สมมะ", phone: "0861140713", lab: "", note: "พิมพ์ปากทำฟันปลอม" },
  { id: 23, visitDate: "2026-06-22", apptDate: "2026-07-27", time: "18:00", hn: "000291531", name: "นางอลินี รัตนประเทป", phone: "0980050794", lab: "", note: "Try in teeth (LRPD) + bordermolding on lower" },
];

const COLORS = {
  bg: "#F0F4F8",
  surface: "#FFFFFF",
  primary: "#1E6FA8",
  primaryLight: "#EBF4FC",
  accent: "#2EB87A",
  accentLight: "#E8F8F2",
  warn: "#E07B39",
  warnLight: "#FEF3EC",
  text: "#1A2332",
  textMid: "#4A5568",
  textLight: "#94A3B8",
  border: "#E2E8F0",
  headerBg: "#1A2B42",
};

const NOTE_TYPES = {
  "F/U": { color: "#2EB87A", bg: "#E8F8F2" },
  "Insert": { color: "#1E6FA8", bg: "#EBF4FC" },
  "Scaling": { color: "#7C3AED", bg: "#F5F3FF" },
  "Recheck": { color: "#D97706", bg: "#FFFBEB" },
  "VPT": { color: "#DC2626", bg: "#FEF2F2" },
  "Emer": { color: "#DC2626", bg: "#FEF2F2" },
  "UTP": { color: "#0891B2", bg: "#ECFEFF" },
  "TP": { color: "#0891B2", bg: "#ECFEFF" },
};

function getNoteTag(note) {
  for (const [key, style] of Object.entries(NOTE_TYPES)) {
    if (note.toUpperCase().includes(key.toUpperCase())) return { label: key, ...style };
  }
  return { label: "นัด", color: "#64748B", bg: "#F1F5F9" };
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("th-TH", { day: "2-digit", month: "short", year: "numeric" });
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

// ─── MODAL ───────────────────────────────────────────────────────────────────
function Modal({ appt, onClose, onSave, onDelete }) {
  const [form, setForm] = useState({ ...appt });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 16 }}>
      <div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 520, boxShadow: "0 20px 60px rgba(0,0,0,0.25)", overflow: "hidden" }}>
        {/* Header */}

        <div style={{ background: COLORS.headerBg, padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ color: "#94A3B8", fontSize: 12, marginBottom: 4 }}>แก้ไขข้อมูลนัด</div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 17 }}>{form.name}</div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>✕</button>
        </div>
        {/* Body */}
        <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 14, maxHeight: "65vh", overflowY: "auto" }}>
          {[
            ["ชื่อผู้รับบริการ", "name", "text"],
            ["HN", "hn", "text"],
            ["เบอร์โทร", "phone", "text"],
            ["วันนัดตัดไป", "apptDate", "date"],
            ["เวลานัดเริ่ม", "time", "time"],
            ["Lab", "lab", "text"],
            ["หมายเหตุ", "note", "text"],
          ].map(([label, key, type]) => (
            <div key={key}>
              <label style={{ display: "block", fontSize: 12, color: COLORS.textMid, marginBottom: 4, fontWeight: 600 }}>{label}</label>
              <input
                type={type}
                value={form[key] || ""}
                onChange={e => set(key, e.target.value)}
                style={{ width: "100%", padding: "9px 12px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: 14, color: COLORS.text, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }}
                onFocus={e => e.target.style.borderColor = COLORS.primary}
                onBlur={e => e.target.style.borderColor = COLORS.border}
              />
            </div>
          ))}
        </div>
        {/* Footer */}
        <div style={{ padding: "16px 24px", borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 10, justifyContent: "space-between" }}>
          <button onClick={() => onDelete(appt.id)} style={{ background: "#FEE2E2", color: "#DC2626", border: "none", borderRadius: 8, padding: "9px 16px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>ลบนัด</button>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={onClose} style={{ background: COLORS.bg, color: COLORS.textMid, border: "none", borderRadius: 8, padding: "9px 16px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>ยกเลิก</button>
            <button onClick={() => { onSave(form); onClose(); }} style={{ background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, padding: "9px 20px", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>บันทึก</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ADD MODAL ────────────────────────────────────────────────────────────────
function AddModal({ defaultDate, onClose, onAdd }) {
  const [form, setForm] = useState({ visitDate: new Date().toISOString().slice(0, 10), apptDate: defaultDate || "", time: "13:00", hn: "", name: "", phone: "", lab: "", note: "" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 16 }}>
      <div style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 520, boxShadow: "0 20px 60px rgba(0,0,0,0.25)", overflow: "hidden" }}>
        <div style={{ background: COLORS.accent, padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 17 }}>+ เพิ่มนัดใหม่</div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "#fff", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontSize: 16 }}>✕</button>
        </div>
        <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 14, maxHeight: "65vh", overflowY: "auto" }}>
          {[
            ["ชื่อผู้รับบริการ", "name", "text"],
            ["HN", "hn", "text"],
            ["เบอร์โทร", "phone", "text"],
            ["วันที่รับบริการ", "visitDate", "date"],
            ["วันนัดตัดไป", "apptDate", "date"],
            ["เวลานัดเริ่ม", "time", "time"],
            ["Lab", "lab", "text"],
            ["หมายเหตุ", "note", "text"],
          ].map(([label, key, type]) => (
            <div key={key}>
              <label style={{ display: "block", fontSize: 12, color: COLORS.textMid, marginBottom: 4, fontWeight: 600 }}>{label}</label>
              <input type={type} value={form[key] || ""} onChange={e => set(key, e.target.value)} style={{ width: "100%", padding: "9px 12px", border: `1.5px solid ${COLORS.border}`, borderRadius: 8, fontSize: 14, color: COLORS.text, outline: "none", boxSizing: "border-box", fontFamily: "inherit" }} />
            </div>
          ))}
        </div>
        <div style={{ padding: "16px 24px", borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ background: COLORS.bg, color: COLORS.textMid, border: "none", borderRadius: 8, padding: "9px 16px", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>ยกเลิก</button>
          <button onClick={() => { if (form.name && form.apptDate) { onAdd({ ...form, id: Date.now() }); onClose(); } }} style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 8, padding: "9px 20px", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>เพิ่มนัด</button>
        </div>
      </div>
    </div>
  );
}

// ─── CALENDAR VIEW ───────────────────────────────────────────────────────────
function CalendarView({ appointments, onSelect, onAddDate }) {
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [hoveredDay, setHoveredDay] = useState(null);

  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const firstDay = getFirstDayOfMonth(calYear, calMonth);

  const apptsByDay = useMemo(() => {
    const map = {};
    appointments.forEach(a => {
      if (!a.apptDate) return;
      const d = new Date(a.apptDate);
      if (d.getFullYear() === calYear && d.getMonth() === calMonth) {
        const day = d.getDate();
        if (!map[day]) map[day] = [];
        map[day].push(a);
      }
    });
    return map;
  }, [appointments, calYear, calMonth]);

  const monthNames = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
  const dayNames = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];

  const prevMonth = () => { if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); } else setCalMonth(m => m - 1); };
  const nextMonth = () => { if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); } else setCalMonth(m => m + 1); };

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const [selectedDay, setSelectedDay] = useState(null);

  return (
    <div>
      {/* Calendar header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <button onClick={prevMonth} style={{ background: COLORS.surface, border: `1.5px solid ${COLORS.border}`, borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontWeight: 700, color: COLORS.textMid, fontSize: 16 }}>‹</button>
        <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.text }}>{monthNames[calMonth]} {calYear + 543}</div>
        <button onClick={nextMonth} style={{ background: COLORS.surface, border: `1.5px solid ${COLORS.border}`, borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontWeight: 700, color: COLORS.textMid, fontSize: 16 }}>›</button>
      </div>

      {/* Day headers */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 4 }}>
        {dayNames.map((d, i) => (
          <div key={d} style={{ textAlign: "center", fontSize: 12, fontWeight: 700, color: i === 0 ? "#DC2626" : i === 6 ? "#1E6FA8" : COLORS.textMid, padding: "6px 0" }}>{d}</div>
        ))}
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
        {cells.map((day, idx) => {
          if (!day) return <div key={`empty-${idx}`} />;
          const appts = apptsByDay[day] || [];
          const isToday = calYear === today.getFullYear() && calMonth === today.getMonth() && day === today.getDate();
          const isSel = selectedDay === day;
          const isSun = (firstDay + day - 1) % 7 === 0;
          const isSat = (firstDay + day - 1) % 7 === 6;
          const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

          return (
            <div
              key={day}
              onClick={() => setSelectedDay(isSel ? null : day)}
              onDoubleClick={() => onAddDate(dateStr)}
              style={{
                borderRadius: 10,
                padding: "6px 4px",
                minHeight: 72,
                background: isSel ? COLORS.primaryLight : isToday ? "#FFF8E1" : COLORS.surface,
                border: `1.5px solid ${isSel ? COLORS.primary : isToday ? "#FBC02D" : COLORS.border}`,
                cursor: "pointer",
                transition: "all 0.15s",
                position: "relative",
              }}
            >
              <div style={{ fontWeight: isToday ? 800 : 600, fontSize: 13, color: isSun ? "#DC2626" : isSat ? "#1E6FA8" : COLORS.text, textAlign: "center", marginBottom: 4 }}>
                {isToday ? <span style={{ background: "#FBC02D", borderRadius: "50%", padding: "1px 5px" }}>{day}</span> : day}
              </div>
              {appts.slice(0, 3).map(a => {
                const tag = getNoteTag(a.note);
                return (
                  <div
                    key={a.id}
                    onClick={e => { e.stopPropagation(); onSelect(a); }}
                    style={{ background: tag.bg, color: tag.color, fontSize: 10, fontWeight: 600, borderRadius: 4, padding: "2px 4px", marginBottom: 2, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", cursor: "pointer" }}
                    title={`${a.time} ${a.name}`}
                  >
                    {a.time} {a.name.split(" ")[0]}
                  </div>
                );
              })}
              {appts.length > 3 && <div style={{ fontSize: 10, color: COLORS.textLight, textAlign: "center" }}>+{appts.length - 3}</div>}
            </div>
          );
        })}
      </div>

      {/* Selected day detail */}
      {selectedDay && apptsByDay[selectedDay] && (
        <div style={{ marginTop: 16, background: COLORS.surface, borderRadius: 12, border: `1.5px solid ${COLORS.primary}`, overflow: "hidden" }}>
          <div style={{ background: COLORS.primaryLight, padding: "10px 16px", fontWeight: 700, color: COLORS.primary, fontSize: 14 }}>
            นัด {selectedDay} {monthNames[calMonth]} {calYear + 543} — {apptsByDay[selectedDay].length} ราย
          </div>
          {apptsByDay[selectedDay].sort((a, b) => a.time.localeCompare(b.time)).map(a => {
            const tag = getNoteTag(a.note);
            return (
              <div key={a.id} onClick={() => onSelect(a)} style={{ padding: "12px 16px", borderBottom: `1px solid ${COLORS.border}`, cursor: "pointer", display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ fontWeight: 700, color: COLORS.primary, minWidth: 42, fontSize: 14 }}>{a.time}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: COLORS.text, fontSize: 14 }}>{a.name}</div>
                  <div style={{ fontSize: 12, color: COLORS.textMid, marginTop: 2 }}>HN {a.hn} · {a.phone}</div>
                </div>
                <div style={{ background: tag.bg, color: tag.color, fontSize: 11, fontWeight: 700, borderRadius: 6, padding: "3px 8px", whiteSpace: "nowrap" }}>{tag.label}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── TABLE VIEW ───────────────────────────────────────────────────────────────
function TableView({ appointments, onSelect, search }) {
  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return appointments.filter(a =>
      a.name.toLowerCase().includes(s) ||
      a.hn.includes(s) ||
      a.phone.includes(s) ||
      a.note.toLowerCase().includes(s)
    ).sort((a, b) => a.apptDate.localeCompare(b.apptDate) || a.time.localeCompare(b.time));
  }, [appointments, search]);

  // Group by date
  const grouped = useMemo(() => {
    const map = {};
    filtered.forEach(a => {
      if (!map[a.apptDate]) map[a.apptDate] = [];
      map[a.apptDate].push(a);
    });
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  const dayNamesTH = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {grouped.map(([date, appts]) => {
        const d = new Date(date);
        const dayName = dayNamesTH[d.getDay()];
        const isToday = date === new Date().toISOString().slice(0, 10);
        return (
          <div key={date} style={{ borderRadius: 12, overflow: "hidden", border: `1.5px solid ${isToday ? COLORS.primary : COLORS.border}`, background: COLORS.surface }}>
            <div style={{ padding: "10px 16px", background: isToday ? COLORS.primaryLight : "#F8FAFC", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: isToday ? COLORS.primary : COLORS.text }}>
                {isToday && <span style={{ background: COLORS.primary, color: "#fff", borderRadius: 6, padding: "1px 7px", fontSize: 11, marginRight: 8 }}>วันนี้</span>}
                วัน{dayName}ที่ {formatDate(date)}
              </div>
              <div style={{ fontSize: 13, color: COLORS.textMid, fontWeight: 600 }}>{appts.length} ราย</div>
            </div>
            {appts.sort((a, b) => a.time.localeCompare(b.time)).map((a, i) => {
              const tag = getNoteTag(a.note);
              return (
                <div
                  key={a.id}
                  onClick={() => onSelect(a)}
                  style={{ padding: "12px 16px", borderTop: i === 0 ? "none" : `1px solid ${COLORS.border}`, cursor: "pointer", display: "flex", gap: 12, alignItems: "flex-start", transition: "background 0.1s" }}
                  onMouseEnter={e => e.currentTarget.style.background = COLORS.bg}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <div style={{ fontWeight: 700, color: COLORS.primary, minWidth: 48, fontSize: 14, paddingTop: 2 }}>{a.time}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, color: COLORS.text, fontSize: 14, marginBottom: 3 }}>{a.name}</div>
                    <div style={{ fontSize: 12, color: COLORS.textMid }}>HN {a.hn} · 📞 {a.phone}{a.lab ? ` · Lab: ${a.lab}` : ""}</div>
                    <div style={{ fontSize: 12, color: COLORS.textMid, marginTop: 3 }}>📋 {a.note}</div>
                  </div>
                  <div style={{ background: tag.bg, color: tag.color, fontSize: 11, fontWeight: 700, borderRadius: 6, padding: "3px 8px", whiteSpace: "nowrap", flexShrink: 0 }}>{tag.label}</div>
                </div>
              );
            })}
          </div>
        );
      })}
      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: 48, color: COLORS.textLight }}>ไม่พบข้อมูล</div>
      )}
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [appointments, setAppointments] = useState(() => {
  const saved = localStorage.getItem('dental-appointments');
  return saved ? JSON.parse(saved) : initialAppointments;
});
useEffect(() => {
  localStorage.setItem('dental-appointments', JSON.stringify(appointments));
}, [appointments]);
  const [view, setView] = useState("table"); // "table" | "calendar"
  const [search, setSearch] = useState("");
  const [editAppt, setEditAppt] = useState(null);
  const [addDate, setAddDate] = useState(null);
  const [showAdd, setShowAdd] = useState(false);

  const handleSave = (updated) => setAppointments(prev => prev.map(a => a.id === updated.id ? updated : a));
  const handleDelete = (id) => { setAppointments(prev => prev.filter(a => a.id !== id)); setEditAppt(null); };
  const handleAdd = (appt) => setAppointments(prev => [...prev, appt]);

  const todayCount = useMemo(() => appointments.filter(a => a.apptDate === new Date().toISOString().slice(0, 10)).length, [appointments]);
  const thisWeek = useMemo(() => {
    const today = new Date();
    const end = new Date(today); end.setDate(today.getDate() + 7);
    return appointments.filter(a => { const d = new Date(a.apptDate); return d >= today && d <= end; }).length;
  }, [appointments]);

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif" }}>
      {/* Top bar */}
      <div style={{ background: COLORS.headerBg, padding: "0 24px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ background: COLORS.primary, borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🦷</div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, lineHeight: 1.2 }}>ระบบนัดคนไข้</div>
              <div style={{ color: "#64748B", fontSize: 11 }}>Dental Appointment</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {["table", "calendar"].map(v => (
              <button key={v} onClick={() => setView(v)} style={{ background: view === v ? COLORS.primary : "rgba(255,255,255,0.08)", color: view === v ? "#fff" : "#94A3B8", border: "none", borderRadius: 8, padding: "7px 16px", cursor: "pointer", fontWeight: 600, fontSize: 13, fontFamily: "inherit" }}>
                {v === "table" ? "📋 รายการ" : "📅 ปฏิทิน"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 16px" }}>
        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 20 }}>
          {[
            { label: "วันนี้", value: todayCount, icon: "📅", color: COLORS.primary, bg: COLORS.primaryLight },
            { label: "7 วันข้างหน้า", value: thisWeek, icon: "📆", color: COLORS.accent, bg: COLORS.accentLight },
            { label: "นัดทั้งหมด", value: appointments.length, icon: "👥", color: COLORS.warn, bg: COLORS.warnLight },
          ].map(s => (
            <div key={s.label} style={{ background: s.bg, border: `1.5px solid ${s.color}22`, borderRadius: 12, padding: "14px 16px" }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontWeight: 800, fontSize: 26, color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 12, color: COLORS.textMid, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + Add */}
        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          <input
            placeholder="🔍 ค้นหาชื่อ, HN, เบอร์..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, padding: "10px 16px", border: `1.5px solid ${COLORS.border}`, borderRadius: 10, fontSize: 14, outline: "none", background: COLORS.surface, fontFamily: "inherit", color: COLORS.text }}
          />
          <button onClick={() => { setAddDate(null); setShowAdd(true); }} style={{ background: COLORS.accent, color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", cursor: "pointer", fontWeight: 700, fontSize: 13, fontFamily: "inherit", whiteSpace: "nowrap" }}>+ เพิ่มนัด</button>
        </div>

        {/* Content */}
        {view === "table"
          ? <TableView appointments={appointments} onSelect={setEditAppt} search={search} />
          : <CalendarView appointments={appointments} onSelect={setEditAppt} onAddDate={(d) => { setAddDate(d); setShowAdd(true); }} />
        }
      </div>

      {/* Modals */}
      {editAppt && <Modal appt={editAppt} onClose={() => setEditAppt(null)} onSave={handleSave} onDelete={handleDelete} />}
      {showAdd && <AddModal defaultDate={addDate} onClose={() => setShowAdd(false)} onAdd={handleAdd} />}
    </div>
  );
}