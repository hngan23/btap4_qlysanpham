let products = [
    "Sony Xperia",
    "Samsung Galaxy",
    "Nokia 6",
    "Xiaomi Redmi Note 4",
    "Apple iPhone 6S",
    "Xiaomi Mi 5s Plus",
    "Apple iPhone 8 Plus",
    "Fujitsu F-04E",
    "Oppo A71"
];
let viTriSua = -1;

function hienThiDanhSach() {
    const tbody = document.getElementById("bangSanPham");
    tbody.innerHTML = "";

    for (let i = 0; i < products.length; i++) {
        const tr = document.createElement("tr");

        const tdStt = document.createElement("td");
        tdStt.innerText = i + 1;

        const tdTen = document.createElement("td");
        tdTen.innerText = products[i];
        tdTen.className = "ten-sp";
        tdTen.addEventListener("click", function () {
            viTriSua = i;
            document.getElementById("tenSua").value = products[i];
        });

        const tdXoa = document.createElement("td");
        const btnXoa = document.createElement("button");
        btnXoa.type = "button";
        btnXoa.innerText = "Xoá";
        btnXoa.addEventListener("click", function () {
            xoaSanPham(i);
        });
        tdXoa.appendChild(btnXoa);

        tr.appendChild(tdStt);
        tr.appendChild(tdTen);
        tr.appendChild(tdXoa);
        tbody.appendChild(tr);
    }
}

function themSanPham(event) {
    event.preventDefault();
    const input = document.getElementById("tenMoi");
    const ten = input.value.trim();
    if (!ten) return;

    products.push(ten);
    input.value = "";
    document.getElementById("thongBao").innerText = `Đã thêm sản phẩm "${ten}".`;
    hienThiDanhSach();
}

function suaSanPham(event) {
    event.preventDefault();
    const input = document.getElementById("tenSua");
    const tenMoi = input.value.trim();
    if (viTriSua === -1 || !tenMoi) return;

    products[viTriSua] = tenMoi;
    viTriSua = -1;
    input.value = "";
    document.getElementById("thongBao").innerText = "Đã cập nhật tên sản phẩm.";
    hienThiDanhSach();
}

function xoaSanPham(index) {
    const viTri = products.indexOf(products[index]);
    if (viTri !== -1) {
        const daXoa = products[viTri];
        products.splice(viTri, 1);
        if (viTriSua === viTri) {
            viTriSua = -1;
            document.getElementById("tenSua").value = "";
        }
        document.getElementById("thongBao").innerText = `Đã xoá "${daXoa}".`;
        hienThiDanhSach();
    }
}

document.getElementById("formThem").addEventListener("submit", themSanPham);
document.getElementById("formSua").addEventListener("submit", suaSanPham);

hienThiDanhSach();