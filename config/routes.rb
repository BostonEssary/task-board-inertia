Rails.application.routes.draw do
  get "board", to: "board#show"
  resources :cards, only: [:show, :update], path: "board/cards"
  get "ai/stream", to: "ai#stream"
  root to: redirect("/board")

  get "up" => "rails/health#show", as: :rails_health_check
end
