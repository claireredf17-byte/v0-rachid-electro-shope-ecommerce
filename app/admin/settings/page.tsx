import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Paramètres</h1>
        <p className="text-muted-foreground">Configurer votre boutique</p>
      </div>

      <div className="grid gap-6 max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Informations générales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="shop-name">Nom de la boutique</Label>
              <Input id="shop-name" defaultValue="RachidElectroShop" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsapp">Numéro WhatsApp</Label>
              <Input id="whatsapp" defaultValue="+212 600 000 000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="contact@rachidelectro.ma" />
            </div>
            <Button className="bg-primary hover:bg-primary-dark">Enregistrer</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Paramètres de livraison</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="shipping-fee">Frais de livraison (MAD)</Label>
              <Input id="shipping-fee" type="number" defaultValue="50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="free-shipping">Livraison gratuite à partir de (MAD)</Label>
              <Input id="free-shipping" type="number" defaultValue="500" />
            </div>
            <Button className="bg-primary hover:bg-primary-dark">Enregistrer</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
