let choice;

do {
  choice = +prompt(
    "===== QUẢN LÝ CÔNG VIỆC =====\n" +
    "1. Thêm công việc mới\n" +
    "2. Hiển thị tất cả công việc\n" +
    "3. Cập nhật trạng thái công việc theo ID\n" +
    "4. Lọc công việc theo trạng thái\n" +
    "5. Sắp xếp công việc theo trạng thái\n" +
    "0. Thoát"
  );

  switch (choice) {
    case 1: {
      let id = +prompt("Nhập ID công việc:");
      let name = prompt("Nhập tên công việc:");
      let description = prompt("Nhập mô tả:");
      let startTime = prompt("Nhập thời gian bắt đầu:");
      let status = prompt("Nhập trạng thái (pending / done):");

      tasks.push({ id, name, description, startTime, status });
      alert("✅ Thêm công việc thành công!");
      break;
    }

    case 2: {
      if (tasks.length === 0) {
        alert("❌ Danh sách công việc trống!");
      } else {
        console.table(tasks);
      }
      break;
    }

    case 3: {
      let id = +prompt("Nhập ID công việc cần cập nhật:");
      let task = tasks.find(t => t.id === id);

      if (task) {
        task.status = prompt(
          "Nhập trạng thái mới (pending / done):",
          task.status
        );
        alert("✅ Cập nhật trạng thái thành công!");
      } else {
        alert("❌ Không tìm thấy công việc!");
      }
      break;
    }

    case 4: {
      let status = prompt("Nhập trạng thái cần lọc (pending / done):");
      let result = tasks.filter(t => t.status === status);

      if (result.length > 0) {
        console.table(result);
      } else {
        alert("❌ Không có công việc phù hợp!");
      }
      break;
    }

    case 5: {
      // pending lên trước, done xuống sau
      tasks.sort((a, b) => a.status.localeCompare(b.status));
      alert("✅ Đã sắp xếp công việc theo trạng thái!");
      console.table(tasks);
      break;
    }

    case 0:
      alert("👋 Thoát chương trình!");
      break;

    default:
      alert("⚠️ Lựa chọn không hợp lệ!");
  }

} while (choice !== 0);
