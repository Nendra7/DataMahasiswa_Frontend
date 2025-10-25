import { useEffect, useState } from "react";
import axios from "axios";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, TextField, Button, Stack, Dialog, DialogTitle,
  DialogContent, DialogActions
} from "@mui/material";

export default function DataSiswa() {
  const [dataSiswa, setDataSiswa] = useState([]);
  const [form, setForm] = useState({ nama_siswa: "", alamat_siswa: "", tgl_siswa: "", jurusan_siswa: "" });

  const [editForm, setEditForm] = useState({ kode_siswa: null, nama_siswa: "", alamat_siswa: "", tgl_siswa: "", jurusan_siswa: "" });
  const [openEdit, setOpenEdit] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const res = await axios.get("http://localhost:3000/api/data_siswa");
    setDataSiswa(res.data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await axios.post("http://localhost:3000/api/data_siswa", form);
    setForm({ nama_siswa: "", alamat_siswa: "", tgl_siswa: "", jurusan_siswa: "" });
    loadData();
  }

  async function handleDelete(kode_siswa) {
    await axios.delete(`http://localhost:3000/api/data_siswa/${kode_siswa}`);
    loadData();
  }

  function handleEditOpen(p) {
    setEditForm({ kode_siswa: p.kode_siswa, nama_siswa: p.nama_siswa, alamat_siswa: p.alamat_siswa, tgl_siswa: p.tgl_siswa, jurusan_siswa: p.jurusan_siswa });
    setOpenEdit(true);
  }

  function handleEditClose() {
    setOpenEdit(false);
  }

  async function handleEditSave() {
    await axios.put(`http://localhost:3000/api/data_siswa/${editForm.kode_siswa}`, {
      nama_siswa: editForm.nama_siswa,
      alamat_siswa: editForm.alamat_siswa,
      tgl_siswa: editForm.tgl_siswa,
      jurusan_siswa: editForm.jurusan_siswa,
    });
    setOpenEdit(false);
    loadData();
  }

  return (
    <div>
      <h2>Data Siswa</h2>
      <form onSubmit={handleSubmit}>
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <TextField label="Nama Siswa" value={form.nama_siswa} onChange={(e) => setForm({ ...form, nama_siswa: e.target.value })} />
          <TextField label="Alamat siswa" value={form.alamat_siswa} onChange={(e) => setForm({ ...form, alamat_siswa: e.target.value })} />
          <TextField label="Tgl siswa" value={form.tgl_siswa} onChange={(e) => setForm({ ...form, tgl_siswa: e.target.value })} />
          <TextField label="Jurusan siswa" value={form.jurusan_siswa} onChange={(e) => setForm({ ...form, jurusan_siswa: e.target.value })} />
          <Button type="submit" variant="contained" color="primary">Tambah</Button>
        </Stack>
      </form>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nama siswa</TableCell>
              <TableCell>Alamat siswa</TableCell>
              <TableCell>Tanggal siswa</TableCell>
              <TableCell>Jurusan siswa</TableCell>
              <TableCell>Aksi</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {dataSiswa.map((p) => (
              <TableRow key={p.kode_siswa}>
                <TableCell>{p.nama_siswa}</TableCell>
                <TableCell>{p.alamat_siswa}</TableCell>
                <TableCell>{p.tgl_siswa}</TableCell>
                <TableCell>{p.jurusan_siswa}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <Button variant="outlined" color="primary" onClick={() => handleEditOpen(p)}>Edit</Button>
                    <Button color="error" onClick={() => handleDelete(p.kode_siswa)}>Hapus</Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openEdit} onClose={handleEditClose}>
        <DialogTitle>Edit Data siswa</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Nama siswa" value={editForm.nama_siswa} onChange={(e) => setEditForm({ ...editForm, nama_siswa: e.target.value })} />
            <TextField label="Alamat siswa" value={editForm.alamat_siswa} onChange={(e) => setEditForm({ ...editForm, alamat_siswa: e.target.value })} />
            <TextField label="Tanggal siswa" value={editForm.tgl_siswa} onChange={(e) => setEditForm({ ...editForm, tgl_siswa: e.target.value })} />
            <TextField label="Jurusan siswa" value={editForm.jurusan_siswa} onChange={(e) => setEditForm({ ...editForm, jurusan_siswa: e.target.value })} />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditClose}>Batal</Button>
          <Button onClick={handleEditSave} variant="contained" color="primary">Simpan</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
