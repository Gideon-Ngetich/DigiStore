import React from 'react';
import { useSearchParams } from 'react-router-dom';
import Products from './product';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');

  return <Products />;
};

export default Search;