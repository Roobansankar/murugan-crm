import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

function createData(
  name,
  calories,
  fat,
  carbs,
  protein,
  sugar,
  fiber,
  sodium,
  cholesterol,
  vitaminA,
  vitaminC,
  calcium,
  iron,
  potassium
) {
  return {
    name,
    calories,
    fat,
    carbs,
    protein,
    sugar,
    fiber,
    sodium,
    cholesterol,
    vitaminA,
    vitaminC,
    calcium,
    iron,
    potassium,
  };
}

const rows = [
  createData(
    "Frozen yoghurt",
    159,
    6.0,
    24,
    4.0,
    20,
    0.5,
    45,
    5,
    500,
    2,
    100,
    1.2,
    150
  ),
  createData(
    "Ice cream sandwich",
    237,
    9.0,
    37,
    4.3,
    28,
    1.2,
    120,
    15,
    800,
    3,
    150,
    1.8,
    200
  ),
  createData(
    "Eclair",
    262,
    16.0,
    24,
    6.0,
    22,
    0.8,
    80,
    10,
    600,
    2.5,
    120,
    2.0,
    180
  ),
  createData(
    "Cupcake",
    305,
    3.7,
    67,
    4.3,
    40,
    1.0,
    150,
    25,
    700,
    4,
    160,
    2.3,
    210
  ),
  createData(
    "Gingerbread",
    356,
    16.0,
    49,
    3.9,
    30,
    2.5,
    95,
    8,
    550,
    3.5,
    140,
    1.5,
    190
  ),
];

export default function BasicTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 1200 }} aria-label="nutrition table">
        <TableHead>
          <TableRow>
            <TableCell>Dessert (100g serving)</TableCell>
            <TableCell align="right">Calories</TableCell>
            <TableCell align="right">Fat&nbsp;(g)</TableCell>
            <TableCell align="right">Carbs&nbsp;(g)</TableCell>
            <TableCell align="right">Protein&nbsp;(g)</TableCell>
            <TableCell align="right">Sugar&nbsp;(g)</TableCell>
            <TableCell align="right">Fiber&nbsp;(g)</TableCell>
            <TableCell align="right">Sodium&nbsp;(mg)</TableCell>
            <TableCell align="right">Cholesterol&nbsp;(mg)</TableCell>
            <TableCell align="right">Vitamin A&nbsp;(IU)</TableCell>
            <TableCell align="right">Vitamin C&nbsp;(mg)</TableCell>
            <TableCell align="right">Calcium&nbsp;(mg)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.name}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
              <TableCell align="right">{row.calories}</TableCell>
              <TableCell align="right">{row.fat}</TableCell>
              <TableCell align="right">{row.carbs}</TableCell>
              <TableCell align="right">{row.protein}</TableCell>
              <TableCell align="right">{row.sugar}</TableCell>
              <TableCell align="right">{row.fiber}</TableCell>
              <TableCell align="right">{row.sodium}</TableCell>
              <TableCell align="right">{row.cholesterol}</TableCell>
              <TableCell align="right">{row.vitaminA}</TableCell>
              <TableCell align="right">{row.vitaminC}</TableCell>
              <TableCell align="right">{row.calcium}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
