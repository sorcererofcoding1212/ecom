from django.db import models
from django.conf import settings

# Create your models here.


class Order(models.Model):
    class OrderStatus(models.TextChoices):
        CONFIRMED = 'C', 'Confirmed'
        SHIPPED = 'S', 'Shipped'
        DELIVERED = 'D', 'Delivered'
        CANCELLED = 'E', 'Cancelled'
    order_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='orders')
    created_at = models.DateTimeField(auto_now_add=True)
    products = models.ManyToManyField('products.Product', through='OrderItem')
    status = models.CharField(
        max_length=1, choices=OrderStatus.choices, default=OrderStatus.CONFIRMED)

    def __str__(self):
        return f"{self.order_by}:{self.created_at}"


class OrderItem(models.Model):
    order = models.ForeignKey(
        to=Order, on_delete=models.CASCADE, related_name="items")
    product = models.ForeignKey("products.Product", on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
    item_price = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.order}:{self.product}"
