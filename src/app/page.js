'use client'; /* DEV: CAIO CESAR PASCHOAL TAVARES*/
import * as React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';

export default function HomePage() {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Título no topo */}
        <Box sx={{ mt: 2 }}>
          <h2 style={{ textAlign: 'center' }}>
            Dev: Caio Cesar Paschoal Tavares
          </h2>
        </Box>

        {/* Conteúdo centralizado */}
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Typography variant="h4" gutterBottom>
            Bem-vindo
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Esta é uma página simples feita com o Next.js, com o bundler Turbopack e com a biblioteca responsiva
            Material UI.
          </Typography>
          <Button variant="contained" color="primary">
            Começar
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
