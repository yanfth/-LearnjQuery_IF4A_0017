const $inputTugas = $("#inputTugas");
const $inputTanggal = $("#inputTanggal");
const $btnTambah = $("#btnTambah");
const $daftarTugas = $("#daftarTugas");

let editItem = null;

function showKonfirmasi(item) {
  $("#popupKonfirmasi").remove();

  let $popup = $(`
    <div id="popupKonfirmasi">
      <div id="popupBox">
        <p>Apakah Antum Yakin ?</p>
        <div id="popupTombol">
          <button id="btnBatal">Batal</button>
          <button id="btnLanjut">Hapus</button>
        </div>
      </div>
    </div>
  `);

  $("body").append($popup);

  $("#btnBatal").on("click", function () {
    $popup.remove();
  });

  $("#btnLanjut").on("click", function () {
    $(item).remove();
    $popup.remove();
    cekDaftarKosong();
  });
}

function cekDaftarKosong() {
  let $pesanKosong = $("#pesanKosong");
  if ($daftarTugas.children().length === 0) {
    if ($pesanKosong.length === 0) {
      let $p = $(
        '<p id="pesanKosong"> Belum ada tugas. Tambahkan tugas baru!</p>',
      );
      $daftarTugas.after($p);
    }
  } else {
    $pesanKosong.remove();
  }
}

$btnTambah.on("click", function () {
  let teksTugas = $inputTugas.val().trim();
  let tanggal = $inputTanggal.val();

  if (teksTugas === "" || tanggal === "") {
    alert("Tugas dan tanggal harus diisi!");
    return;
  }

  if (editItem !== null) {
    $(editItem).find(".teks-tugas").html(teksTugas);
    let $spanTgl = $(editItem).find(".tanggal");
    $spanTgl.html(` ${tanggal}`);
    $spanTgl.data("nilai", tanggal);

    editItem = null;
    $btnTambah.html("Tambah Data");
    $inputTugas.val("");
    $inputTanggal.val("");
    return;
  }

  let $listbaru = $("<li>");

  let $checkbox = $('<input type="checkbox">').addClass("checkbox-tugas");

  let $spanbaru = $("<span>").html(teksTugas).addClass("teks-tugas");

  let $spanTanggal = $("<span>")
    .html(` ${tanggal}`)
    .data("nilai", tanggal)
    .addClass("tanggal");

  let $badge = $("<span>")
    .addClass("badge-status onprogress")
    .html("On Progress");

  $checkbox.on("change", function () {
    if ($(this).is(":checked")) {
      $badge.attr("class", "badge-status done").html("Done");
      $spanbaru.css({ textDecoration: "line-through", color: "#94a3b8" });
    } else {
      $badge.attr("class", "badge-status onprogress").html("On Progress");
      $spanbaru.css({ textDecoration: "none", color: "" });
    }
  });

  let $btnEdit = $("<button>").html("Edit").addClass("edit");

  $btnEdit.on("click", function () {
    $inputTugas.val($spanbaru.html());
    $inputTanggal.val($spanTanggal.data("nilai"));
    editItem = $listbaru;
    $btnTambah.html("Simpan Edit");
  });

  let $btnHapus = $("<button>").html("Hapus").addClass("hapus");

  $btnHapus.on("click", function () {
    showKonfirmasi($listbaru);
  });

  let $divTombol = $("<div>").addClass("tombol-group");
  $divTombol.append($btnEdit, $btnHapus);

  $listbaru.append($checkbox, $spanbaru, $spanTanggal, $badge, $divTombol);
  $daftarTugas.append($listbaru);

  $inputTugas.val("");
  $inputTanggal.val("");
  cekDaftarKosong();
});

$card.on("mouseleave", function () {
  $card.css(
    "transform",
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)",
  );
});

cekDaftarKosong();
