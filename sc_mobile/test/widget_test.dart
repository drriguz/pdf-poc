import 'package:flutter_test/flutter_test.dart';

import 'package:sc_mobile/main.dart';

void main() {
  testWidgets('Home page shows Structured Deposit button', (WidgetTester tester) async {
    await tester.pumpWidget(const MyApp());

    expect(find.text('Structured Deposit'), findsOneWidget);
  });
}
