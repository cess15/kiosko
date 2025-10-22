import { useState } from "react";
import { ShoppingCart, Plus, Minus, Trash2, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Product {
  id: number;
  name: string;
  price: number;
  category: "bebidas" | "snacks";
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  { id: 1, name: "Coca Cola 600ml", price: 20, category: "bebidas", image: "🥤" },
  { id: 2, name: "Agua Natural 1L", price: 15, category: "bebidas", image: "💧" },
  { id: 3, name: "Jugo de Naranja", price: 25, category: "bebidas", image: "🍊" },
  { id: 4, name: "Café Latte", price: 35, category: "bebidas", image: "☕" },
  { id: 5, name: "Té Helado", price: 22, category: "bebidas", image: "🧋" },
  { id: 6, name: "Refresco Sprite", price: 20, category: "bebidas", image: "🥤" },
  { id: 7, name: "Papas Fritas", price: 18, category: "snacks", image: "🍟" },
  { id: 8, name: "Chocolate", price: 25, category: "snacks", image: "🍫" },
  { id: 9, name: "Galletas", price: 15, category: "snacks", image: "🍪" },
  { id: 10, name: "Cacahuates", price: 12, category: "snacks", image: "🥜" },
  { id: 11, name: "Palomitas", price: 20, category: "snacks", image: "🍿" },
  { id: 12, name: "Chicles", price: 8, category: "snacks", image: "🍬" },
];

const Index = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [filter, setFilter] = useState<"all" | "bebidas" | "snacks">("all");

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    toast({
      title: "Agregado al carrito",
      description: `${product.name} agregado`,
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = products.filter(
    (p) => filter === "all" || p.category === filter
  );

  const handlePayment = () => {
    setShowCart(false);
    setShowPayment(true);
  };

  const completePayment = () => {
    toast({
      title: "¡Pago exitoso!",
      description: `Total pagado: $${total.toFixed(2)} MXN`,
    });
    setCart([]);
    setShowPayment(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-6 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">Kiosko Abarrotes</h1>
            <p className="text-lg opacity-90">Autoservicio Rápido</p>
          </div>
          <Button
            size="lg"
            variant="secondary"
            className="relative h-16 w-16 rounded-full text-2xl"
            onClick={() => setShowCart(true)}
          >
            <ShoppingCart className="h-8 w-8" />
            {cartCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-8 w-8 rounded-full flex items-center justify-center bg-accent">
                {cartCount}
              </Badge>
            )}
          </Button>
        </div>
      </header>

      {/* Filters */}
      <div className="container mx-auto py-6 px-4">
        <div className="flex gap-4 justify-center">
          <Button
            size="lg"
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            className="text-lg px-8 py-6"
          >
            Todos
          </Button>
          <Button
            size="lg"
            variant={filter === "bebidas" ? "default" : "outline"}
            onClick={() => setFilter("bebidas")}
            className="text-lg px-8 py-6"
          >
            Bebidas
          </Button>
          <Button
            size="lg"
            variant={filter === "snacks" ? "default" : "outline"}
            onClick={() => setFilter("snacks")}
            className="text-lg px-8 py-6"
          >
            Snacks
          </Button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => addToCart(product)}
            >
              <CardContent className="p-6 flex flex-col items-center gap-4">
                <div className="text-7xl">{product.image}</div>
                <h3 className="text-xl font-semibold text-center">{product.name}</h3>
                <Badge variant="secondary" className="text-lg px-4 py-1">
                  ${product.price} MXN
                </Badge>
                <Button size="lg" className="w-full text-lg py-6">
                  <Plus className="mr-2" /> Agregar
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Cart Dialog */}
      <Dialog open={showCart} onOpenChange={setShowCart}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-3xl">Carrito de Compras</DialogTitle>
            <DialogDescription className="text-lg">
              {cartCount} artículos en tu carrito
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {cart.length === 0 ? (
              <p className="text-center text-muted-foreground py-8 text-xl">
                Tu carrito está vacío
              </p>
            ) : (
              <>
                {cart.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="text-5xl">{item.image}</div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold">{item.name}</h4>
                        <p className="text-lg text-muted-foreground">
                          ${item.price} MXN
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus />
                        </Button>
                        <span className="text-2xl font-bold w-12 text-center">
                          {item.quantity}
                        </span>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus />
                        </Button>
                        <Button
                          size="icon"
                          variant="destructive"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                      <div className="text-xl font-bold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold">Total:</span>
                      <span className="text-3xl font-bold">
                        ${total.toFixed(2)} MXN
                      </span>
                    </div>
                  </CardContent>
                </Card>
                <Button
                  size="lg"
                  className="w-full text-xl py-8"
                  onClick={handlePayment}
                >
                  <CreditCard className="mr-2 h-6 w-6" />
                  Proceder al Pago
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Payment Dialog */}
      <Dialog open={showPayment} onOpenChange={setShowPayment}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-3xl">Pago</DialogTitle>
            <DialogDescription className="text-lg">
              Completa tu compra
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <Card className="bg-muted">
              <CardContent className="p-6">
                <div className="space-y-2 text-lg">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${total.toFixed(2)} MXN</span>
                  </div>
                  <div className="flex justify-between font-bold text-2xl pt-2 border-t">
                    <span>Total:</span>
                    <span>${total.toFixed(2)} MXN</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="grid grid-cols-2 gap-4">
              <Button
                size="lg"
                variant="outline"
                className="text-lg py-8"
                onClick={completePayment}
              >
                💳 Tarjeta
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg py-8"
                onClick={completePayment}
              >
                💵 Efectivo
              </Button>
            </div>
            <Button
              size="lg"
              className="w-full text-xl py-8"
              onClick={completePayment}
            >
              Confirmar Pago
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;
