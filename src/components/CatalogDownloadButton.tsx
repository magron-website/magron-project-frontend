import type { ReactNode } from 'react'
import { useBooks } from '@/hooks/useBooks'
import { toDownloadUrl } from '@/lib/openPdf'
import { useLangPath } from '@/i18n/routing'
import { trackEvent } from '@/lib/analytics'
import { PRODUCT_SORT_ORDER, type ProductPageKey } from '@/pages/products/productRoutes'

type CatalogDownloadButtonProps = {
  /** which product's catalogue to download (matched to the home catalog by sort order) */
  product: ProductPageKey
  className?: string
  children: ReactNode
}

/**
 * Downloads the product's catalogue PDF — the same file the home catalog offers.
 * Falls back to the home catalog section while the book list is loading or if the
 * product has no catalogue registered yet.
 */
export default function CatalogDownloadButton({
  product,
  className,
  children,
}: CatalogDownloadButtonProps) {
  const { books } = useBooks()
  const lp = useLangPath()
  /* 5번 카탈로그는 잉크로 바뀌었다. 교육용 키트 화면은 6번(FERROFLUID KIT) 카탈로그를 받아야 한다. (2026-12-30) */
  const sortOrder = product === 'education' ? PRODUCT_SORT_ORDER.display : PRODUCT_SORT_ORDER[product]
  const pdfUrl = books.find((book) => book.sortOrder === sortOrder)?.pdfUrl

  if (pdfUrl) {
    return (
      <a
        className={className}
        href={toDownloadUrl(pdfUrl)}
        download
        onClick={() => trackEvent('catalog_download', { product, file_url: pdfUrl })}
      >
        {children}
      </a>
    )
  }

  return (
    <a className={className} href={`${lp('/')}#products`}>
      {children}
    </a>
  )
}
