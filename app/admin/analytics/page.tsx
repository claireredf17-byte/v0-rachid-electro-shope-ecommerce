import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Statistiques</h1>
        <p className="text-muted-foreground">Analyses et rapports détaillés</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Statistiques détaillées</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 flex items-center justify-center text-muted-foreground">
            Les statistiques détaillées seront disponibles prochainement
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
