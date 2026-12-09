import { Card, CardContent, CardHeader, CardTitle, Heading, Text } from '@slipstream-ui/core';

export default function DarkPage() {
  return (
    <div className="dark min-h-screen bg-background p-8 text-foreground" data-fixture="dark">
      <Heading level={1}>Dark mode route</Heading>
      <Text className="mt-2 text-muted-foreground">
        The <code>.dark</code> class scopes the dark token set for every descendant.
      </Text>
      <Card className="mt-6 max-w-md">
        <CardHeader>
          <CardTitle>Dark card</CardTitle>
        </CardHeader>
        <CardContent>
          <Text>Card surfaces, borders and muted text all read the scoped variables.</Text>
        </CardContent>
      </Card>
    </div>
  );
}
