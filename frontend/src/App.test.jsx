import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';
import App from './App';

expect.extend(matchers);

describe('Barbie Store Frontend Tests', () => {
  
  beforeEach(() => {

    vi.spyOn(global, 'fetch').mockImplementation(() =>
      Promise.resolve({
        json: () => Promise.resolve([
          { _id: '1', name: 'Кукла Barbie Holiday 2026', price: 49.99 }
        ]),
      })
    );
  });

  it('должен успешно отображать заголовок каталога', async () => {
    render(<App />);
    
    const headerElement = screen.getByText(/Эксклюзивные куклы Barbie/i);
    expect(headerElement).toBeInTheDocument();
  });

  it('должен отображать текст загрузки или карточки товаров', async () => {
    render(<App />);
    
    const loadingText = screen.getByText(/Загрузка товаров/i);
    expect(loadingText).toBeInTheDocument();
  });

  it('должен переключать страницы при клике на навигационную ссылку', async () => {
    render(<App />);

    const aboutLink = screen.getByRole('link', { name: /Про магазин/i });
    
    await userEvent.click(aboutLink);

    const aboutTitle = screen.getByText(/О нашем магазине/i);
    expect(aboutTitle).toBeInTheDocument();

    const catalogTitle = screen.queryByText(/Эксклюзивные куклы Barbie/i);
    expect(catalogTitle).not.toBeInTheDocument();
  });

});