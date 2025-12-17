'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Star, MapPin, Calendar, Filter } from 'lucide-react';

interface Anuncio {
  id: string;
  titulo: string;
  descricao: string;
  cidade: string;
  destaque: boolean;
  estrelas: number;
  createdAt: string;
}

export default function Home() {
  const [anuncios, setAnuncios] = useState<Anuncio[]>([]);
  const [filteredAnuncios, setFilteredAnuncios] = useState<Anuncio[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('destaque');

  useEffect(() => {
    fetchAnuncios();
  }, []);

  useEffect(() => {
    filterAndSortAnuncios();
  }, [anuncios, searchTerm, selectedCity, sortBy]);

  const fetchAnuncios = async () => {
    try {
      const response = await fetch('/api/anuncios');
      if (response.ok) {
        const data = await response.json();
        setAnuncios(data);
      }
    } catch (error) {
      console.error('Erro ao carregar anúncios:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortAnuncios = () => {
    let filtered = [...anuncios];

    // Filtrar por termo de busca
    if (searchTerm) {
      filtered = filtered.filter(anuncio =>
        anuncio.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        anuncio.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
        anuncio.cidade.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por cidade
    if (selectedCity !== 'all') {
      filtered = filtered.filter(anuncio => anuncio.cidade === selectedCity);
    }

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'destaque':
          if (a.destaque !== b.destaque) {
            return b.destaque ? 1 : -1;
          }
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'recentes':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'estrelas':
          return b.estrelas - a.estrelas;
        default:
          return 0;
      }
    });

    setFilteredAnuncios(filtered);
  };

  const getCidades = () => {
    const cidades = [...new Set(anuncios.map(anuncio => anuncio.cidade))];
    return cidades.sort();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const renderStars = (estrelas: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < estrelas ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="relative w-8 h-8">
                <img
                  src="/logo.svg"
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Anúncios
              </h1>
            </div>
            <Link href="/admin/login">
              <Button variant="outline" size="sm">
                Área Admin
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Encontre os Melhores Anúncios
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Descubra oportunidades incríveis em sua cidade
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white dark:bg-gray-800 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar por título, descrição ou cidade..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Cidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as cidades</SelectItem>
                {getCidades().map((cidade) => (
                  <SelectItem key={cidade} value={cidade}>
                    {cidade}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="destaque">Destaques</SelectItem>
                <SelectItem value="recentes">Mais recentes</SelectItem>
                <SelectItem value="estrelas">Mais estrelas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Anúncios Disponíveis ({filteredAnuncios.length})
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {searchTerm || selectedCity !== 'all' 
              ? 'Resultados filtrados' 
              : 'Todos os anúncios ativos'}
          </p>
        </div>

        {filteredAnuncios.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Nenhum anúncio encontrado
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {searchTerm || selectedCity !== 'all'
                ? 'Tente ajustar seus filtros'
                : 'Nenhum anúncio disponível no momento'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAnuncios.map((anuncio) => (
              <Card key={anuncio.id} className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2 line-clamp-2">
                        {anuncio.titulo}
                      </CardTitle>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
                        <MapPin className="h-4 w-4 mr-1" />
                        {anuncio.cidade}
                      </div>
                    </div>
                    {anuncio.destaque && (
                      <Badge variant="default" className="ml-2">
                        Destaque
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4 line-clamp-3">
                    {anuncio.descricao}
                  </CardDescription>
                  
                  <div className="flex items-center mb-4">
                    {renderStars(anuncio.estrelas)}
                    <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                      ({anuncio.estrelas}/5)
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {formatDate(anuncio.createdAt)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p>&copy; 2024 Anúncios. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}