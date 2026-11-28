/**
 * Nhận dữ liệu từ trang Signora Collector và lưu mỗi lượt gửi thành một file JSON
 * trong thư mục Google Drive "Signora Collector data" của chủ script.
 *
 * Cách cài: xem apps-script/HUONG_DAN.md.
 */

const FOLDER_NAME = 'Signora Collector data';
const SCHEMA = 'signora-collector-v1';
const MAX_BYTES = 5 * 1024 * 1024;

function doPost(e) {
  try {
    const raw = e && e.postData ? e.postData.contents : '';
    if (!raw || raw.length > MAX_BYTES) return reply({ ok: false, error: 'empty_or_too_large' });

    const data = JSON.parse(raw);
    if (data.schema !== SCHEMA || !Array.isArray(data.samples)) {
      return reply({ ok: false, error: 'bad_schema' });
    }
    const pid = String(data.participant || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 16) || 'unknown';
    const part = String(data.part || '0').replace(/[^0-9]/g, '').slice(0, 4) || '0';

    // Cùng người + cùng phần thì ghi đè, để gửi lại không sinh file trùng.
    const name = 'signora_' + pid + '_part' + part + '.json';
    const folder = getFolder();
    const existing = folder.getFilesByName(name);
    if (existing.hasNext()) existing.next().setContent(raw);
    else folder.createFile(name, raw, MimeType.PLAIN_TEXT);

    return reply({ ok: true, file: name, samples: data.samples.length });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

// Mở link /exec trên trình duyệt để kiểm tra script đã chạy.
function doGet() {
  return reply({ ok: true, service: 'signora-collector', folder: FOLDER_NAME });
}

function getFolder() {
  const it = DriveApp.getFoldersByName(FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
