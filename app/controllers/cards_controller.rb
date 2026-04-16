class CardsController < ApplicationController
  def show
    card = Card.find(params[:id])
    render inertia: "CardDetail", props: {
      card: { id: card.id, title: card.title, description: card.description, column: card.column, subtasks: [] }
    }
  end

  def update
    card = Card.find(params[:id])
    card.update!(column: params[:column])
    redirect_to board_path
  end
end
