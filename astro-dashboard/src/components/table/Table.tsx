import {
  deleteProductbyId,
  editProductCompleteById,
  getProductbyId,
  listProducts,
} from "@/lib/service.product";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Table as MuiTable,
  TextField,
} from "@mui/material";
import {
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Paper from "@mui/material/Paper";
import type { Product } from "@/lib/interfaces/product.interface";
import moment from "moment";
import { controlPermisosFrontend } from "@/lib/control.permission";

export const Table = () => {
  const [products, setProducts] = useState([]);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState(0);
  const [productId, setProductId] = useState("");
  ////////////////////////////////////////////////
  const [openx, setOpenx] = React.useState(false);
  const [openDialogConfirm, setOpenDialogConfirm] = React.useState(false);

  const getListProducts = async () => {
    const response = await listProducts();
    console.log(response);
    setProducts(response);
  };

  const handleClickOpenDialogConfirm = (product: Product) => {
    setOpenDialogConfirm(true);
    setProductId(product.id);
  };

  const handleCloseDialogConfirm = () => {
    setOpenDialogConfirm(false);
  };

  const handleClickOpen = async (product: Product) => {
    setOpenx(true);
    const response = await getProductbyId(product.id);
    setEditName(response.name);
    setEditPrice(response.price);
    setProductId(product.id);
  };

  const deleteConfirmDialog = async () => {
    await deleteProductbyId(productId);
    getListProducts();
    setOpenDialogConfirm(false);
  };

  const handleClose = () => {
    setOpenx(false);
  };
  //////////////////////////////////////////////////
  useEffect(() => {
    getListProducts();
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("envio edicion");
    const response = await editProductCompleteById(productId, {
      name: editName,
      price: editPrice,
    });
    console.log(response);
    getListProducts();
    handleClose();
  };

  return (
    <Box>
      <TableContainer component={Paper}>
        <MuiTable sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nombre</TableCell>
              <TableCell align="right">Precio</TableCell>
              <TableCell align="right">Activo</TableCell>
              <TableCell align="right">Fecha Creacion</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product: Product, idx) => (
              <TableRow
                key={product.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {idx + 1}
                </TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell align="right">{product.price} Bs.</TableCell>
                <TableCell align="right">
                  {product.active ? (
                    <Chip label="Activo" color="success" />
                  ) : (
                    <Chip label="Desactivado" color="danger" />
                  )}
                </TableCell>
                <TableCell align="right">
                  {moment(product.createdAt).format("DD/MM/YYYY HH:mm")}
                </TableCell>
                <TableCell>
                  {controlPermisosFrontend(
                    ["administrar-usuarios", "administrar-permisos"],
                    "all"
                  ) ? (
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => {
                        handleClickOpen(product);
                      }}
                    >
                      Editar
                    </Button>
                  ) : (
                    ""
                  )}

                  {controlPermisosFrontend(["administrar-usuarios"]) ? (
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => {
                        handleClickOpenDialogConfirm(product);
                      }}
                    >
                      Eliminar
                    </Button>
                  ) : (
                    ""
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </MuiTable>
      </TableContainer>

      <Dialog open={openx} onClose={handleClose}>
        <DialogTitle>Editar Producto</DialogTitle>
        <DialogContent>
          <DialogContentText>Editar producto</DialogContentText>
          <form onSubmit={handleSubmit} id="subscription-form">
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="name"
              label="Nombre Prodcuto"
              type="text"
              fullWidth
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              variant="standard"
            />

            <TextField
              required
              margin="dense"
              id="price"
              name="price"
              label="Precio Producto"
              type="number"
              fullWidth
              value={editPrice}
              onChange={(e) => setEditPrice(Number(e.target.value))}
              variant="standard"
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button type="submit" form="subscription-form">
            Editar
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openDialogConfirm}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Eliminar Producto?</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Una vez eliminado este producto no podra ser rescatado
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialogConfirm}>Cancelar</Button>
          <Button onClick={deleteConfirmDialog} autoFocus>
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
