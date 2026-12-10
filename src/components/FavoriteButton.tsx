import { useDashboardStore } from '../store/useDashboardStore'
import { Button } from '../ui/atoms/Button'

type FavoriteButtonProps = {
  id: string
  name: string
}

function FavoriteButton({ id, name }: FavoriteButtonProps) {
  const isFavorite = useDashboardStore((state) => state.favorites.includes(id))
  const toggleFavorite = useDashboardStore((state) => state.toggleFavorite)

  return (
    <Button
      className="favorite-button"
      size="small"
      aria-pressed={isFavorite}
      aria-label={isFavorite ? `Видалити ${name} з обраного` : `Додати ${name} до обраного`}
      onClick={(event) => {
        event.stopPropagation()
        toggleFavorite(id)
      }}
      onKeyDown={(event) => event.stopPropagation()}
    >
      {isFavorite ? '★ В обраному' : '☆ В обране'}
    </Button>
  )
}

export default FavoriteButton
